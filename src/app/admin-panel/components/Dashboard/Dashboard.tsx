import React, { useState, useMemo } from "react";
import { useAdminContext } from "@/contexts/AdminPanelContext";
import "@/app/admin-panel/components/Dashboard/Dashboard.scss";
import {
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";
import { IUser } from "@/features/user/types";
import Image from "next/image";
import OwnerDashboard from "@/app/admin-panel/components/OwnerDashboard/OwnerDashboard";
import { Button } from "@/components/Button";
import { ReactNode } from "react";
import { IAffiliate } from "@/features/affiliates/types";

const CollapsibleSection: React.FC<{ title: string; children: ReactNode }> = ({
  title,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="action-group">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="action-group-header"
      >
        <h3>{title}</h3>
        <span className="collapse-icon">{isOpen ? "▼" : "▶"}</span>
      </Button>
      {isOpen && children}
    </div>
  );
};
const Dashboard: React.FC = () => {
  const {
    onFetchAffliatesFromUser,
    onFetchGameTransactionsFromUser,
    onFetchCashierTransactionsFromUser,
    onCreditOrRemoveBalanceUser,
    onSetBanUser,
    onSetMuteUser,
    onSetLockWithdrawUser,
    onCreditPrizeRain,
    onSendMessageAsSystem,
    isOwner,
    onFetchDataFromUserName,
    onSetUserRole,
  } = useAdminContext();
  const [rainPrize, setRainPrize] = useState(0);
  const [users, setUsers] = useState<IUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [gameTransactions, setGameTransactions] = useState<IGameTransaction[]>(
    []
  );
  const [cashierTransactions, setCashierTransactions] = useState<
    ICashierTransaction[]
  >([]);
  const [banDescription, setBanDescription] = useState("");
  const [muteDescription, setMuteDescription] = useState("");
  const [balance, setBalance] = useState(0);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [activeTab, setActiveTab] = useState("details");
  const [activeTransactionTab, setActiveTransactionTab] = useState("game");
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [banDuration, setBanDuration] = useState(0);
  const [muteDuration, setMuteDuration] = useState(0);
  const [lockWithdrawUserDuration, setLockWithdrawUser] = useState(0);
  const [lockamount, setLockAmount] = useState(0);
  const [descriptionLock, setDescriptionLock] = useState("");
  const [userAffiliate, setUserAffiliate] = useState<IAffiliate>();

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsDropdownOpen(true);
  };

  const handleSearchUsersByName = async () => {
    if (searchTerm) {
      const fetchedUsers = await onFetchDataFromUserName(searchTerm);
      setUsers(fetchedUsers);
    }
  };

  const handleUserSelectFromDropdown = async (user: IUser) => {
    setSelectedUser(user);
    setSearchTerm(user.displayName);
    setIsDropdownOpen(false);
    if (user) {
      const fetchGameTransactions = async () => {
        const transactions = await onFetchGameTransactionsFromUser(user.id);
        setGameTransactions(transactions);
      };
      fetchGameTransactions();

      const cashierTransactions = await onFetchCashierTransactionsFromUser(
        user.id
      );
      setCashierTransactions(cashierTransactions);

      const affiliate = await onFetchAffliatesFromUser(user.id);
      setUserAffiliate(affiliate);
    }
  };

  const handleBanUser = () => {
    if (selectedUser && banDescription) {
      onSetBanUser(selectedUser.id, true, banDuration, false, banDescription);
      setBanDescription("");
      setBanDuration(30); // Reset to default after use
    }
  };

  const handleUnBanUser = () => {
    if (selectedUser && banDescription) {
      onSetBanUser(selectedUser.id, false, banDuration, false, banDescription);
      setBanDescription("");
      setBanDuration(30); // Reset to default after use
    }
  };

  const handleSetUserRole = (role: string) => {
    if (selectedUser) {
      onSetUserRole(selectedUser.id, role);
    }
  };

  const handleMuteUser = () => {
    if (selectedUser && muteDescription) {
      onSetMuteUser(
        selectedUser.id,
        true,
        muteDuration,
        false,
        muteDescription
      );
      setMuteDescription("");
      setMuteDuration(30); // Reset to default after use
    }
  };

  const handleUnMuteUser = () => {
    if (selectedUser && muteDescription) {
      onSetMuteUser(
        selectedUser.id,
        false,
        muteDuration,
        false,
        muteDescription
      );
      setMuteDescription("");
      setMuteDuration(30);
    }
  };

  const handleAction = (action: () => void) => {
    if (selectedUser) {
      action();
    }
  };

  const renderTransactionsTable = (
    transactions: Array<IGameTransaction | ICashierTransaction>
  ) => (
    <div className="table-container">
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Way</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.id}</td>
              <td>{transaction.type}</td>
              <td>{transaction.way}</td>
              <td>{transaction.amount}</td>
              <td>{transaction.status}</td>
              <td>{new Date(transaction.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  const renderRestrictions = (restrictions: any) => {
    if (!restrictions) return "No restrictions";
    console.log(restrictions);

    const restrictionItems = Array.isArray(restrictions)
      ? restrictions
      : [restrictions];

    return (
      <ul>
        {restrictionItems.map((restriction, index) => (
          <li key={restriction.id || index}>
            {restriction.description} ({restriction.lockType})
            {restriction.isPermanent
              ? " (Permanent)"
              : restriction.isExpired
                ? " (Expired)"
                : ` (Expires at: ${new Date(
                    restriction.expiresAt
                  ).toLocaleString()})`}
          </li>
        ))}
      </ul>
    );
  };
  return (
    <div className="dashboard">
      {isOwner && (
        <div className="owner-dashboard">
          <OwnerDashboard />
        </div>
      )}
      <div className="dashboard-card">
        <h1 className="dashboard-title">Admin Dashboard</h1>

        <div className="user-selection">
          <div className="custom-select">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={() => setIsDropdownOpen(true)}
              placeholder="Search for a user..."
              className="user-search-input"
            />
            {isDropdownOpen && (
              <ul className="user-dropdown">
                {filteredUsers.map((user) => (
                  <li
                    key={user.id}
                    onClick={() => handleUserSelectFromDropdown(user)}
                    className="user-dropdown-item"
                  >
                    {user.displayName} ({user.id})
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Button onClick={handleSearchUsersByName} className="refresh-button">
            Search Users
          </Button>
        </div>

        {selectedUser && (
          <div className="dashboard-content">
            <div className="tab-list">
              <Button
                className={`tab-button ${activeTab === "details" ? "active" : ""}`}
                onClick={() => setActiveTab("details")}
              >
                User Details
              </Button>
              <Button
                className="tab-button"
                onClick={() => setActiveTab("affiliate")}
              >
                Affiliate
              </Button>
              <Button
                className={`tab-button ${
                  activeTab === "transactions" ? "active" : ""
                }`}
                onClick={() => setActiveTab("transactions")}
              >
                Transactions
              </Button>
              <Button
                className={`tab-button ${activeTab === "actions" ? "active" : ""}`}
                onClick={() => setActiveTab("actions")}
              >
                Actions
              </Button>
            </div>

            <div className="tab-content">
              {activeTab === "details" && (
                <div className="user-details">
                  <div className="user-header">
                    <Image
                      src={selectedUser.avatar}
                      alt={selectedUser.displayName}
                      className="user-avatar"
                      width={100}
                      height={100}
                    />
                    <div>
                      <h3>{selectedUser.displayName}</h3>
                      <p>ID: {selectedUser.id}</p>
                      <p>ROLE: {selectedUser.role}</p>
                    </div>
                  </div>
                  <div className="user-info">
                    <p>
                      <strong>Role:</strong> {selectedUser.role}
                    </p>
                    <p>
                      <strong>XP:</strong> {selectedUser.xp}
                    </p>
                    <p>
                      <strong>Steam ID:</strong> {selectedUser.steamId}
                    </p>
                    <p>
                      <strong>Trade URL:</strong> {selectedUser.tradeUrl}
                    </p>
                    <p>
                      <strong>Anonymous:</strong>{" "}
                      {selectedUser.isAnon ? "Yes" : "No"}
                    </p>
                    <p>
                      <strong>Two Factor:</strong>{" "}
                      {selectedUser.twoFactorEnabled ? "Enabled" : "Disabled"}
                    </p>
                    <p>
                      <strong>Balance:</strong> {selectedUser.wallet.balance}
                    </p>
                    <p>
                      <strong>Restrictions:</strong>
                      {renderRestrictions(selectedUser.restrictions)}
                    </p>
                  </div>
                </div>
              )}
              {activeTab === "affiliate" && (
                <div className="affiliate">
                  <div className="affiliate-info">
                    <p>Affiliate Code: {userAffiliate?.code}</p>
                    <p>Affiliates Amount: {userAffiliate?.usersCount}</p>
                    <p>
                      Affiliates Total Wagered: {userAffiliate?.totalWagered}
                    </p>
                    <p>
                      Affiliate Total Deposits: {userAffiliate?.totalDeposited}
                    </p>
                  </div>
                </div>
              )}
              {activeTab === "transactions" && (
                <div className="transactions">
                  <div className="tab-list">
                    <Button
                      className={`tab-button ${
                        activeTransactionTab === "game" ? "active" : ""
                      }`}
                      onClick={() => setActiveTransactionTab("game")}
                    >
                      Game Transactions
                    </Button>
                    <Button
                      className={`tab-button ${
                        activeTransactionTab === "cashier" ? "active" : ""
                      }`}
                      onClick={() => setActiveTransactionTab("cashier")}
                    >
                      Cashier Transactions
                    </Button>
                  </div>
                  {activeTransactionTab === "game" &&
                    renderTransactionsTable(gameTransactions)}
                  {activeTransactionTab === "cashier" &&
                    renderTransactionsTable(cashierTransactions)}
                </div>
              )}

              {activeTab === "actions" && (
                <div className="actions">
                  {selectedUser.role !== "ADMINISTRATOR" &&
                    selectedUser.role !== "OWNER" && (
                      <CollapsibleSection title="User Role">
                        <div className="action-buttons">
                          {selectedUser.role === "YOUTUBER" ? (
                            <Button
                              onClick={() => handleSetUserRole("USER")}
                              className="button"
                            >
                              Set as User
                            </Button>
                          ) : (
                            <Button
                              onClick={() => handleSetUserRole("YOUTUBER")}
                              className="button"
                            >
                              Set as Youtuber
                            </Button>
                          )}
                        </div>
                      </CollapsibleSection>
                    )}
                  <CollapsibleSection title="User Restrictions">
                    <div className="action-input-group">
                      <input
                        type="text"
                        placeholder="Ban Description"
                        value={banDescription}
                        onChange={(e) => setBanDescription(e.target.value)}
                        className="input"
                      />
                      <span>Ban Duration (minutes)</span>
                      <input
                        type="number"
                        placeholder="Ban Duration (days)"
                        value={banDuration}
                        onChange={(e) => setBanDuration(Number(e.target.value))}
                        className="input"
                      />
                      <Button
                        onClick={handleBanUser}
                        className="button primary"
                        disabled={!banDescription || banDuration <= 0}
                      >
                        Ban User
                      </Button>
                      <Button
                        onClick={handleUnBanUser}
                        className="button "
                        disabled={!banDescription || banDuration <= 0}
                      >
                        UnBan User
                      </Button>
                    </div>
                    <div className="action-input-group">
                      <input
                        type="text"
                        placeholder="Mute Description"
                        value={muteDescription}
                        onChange={(e) => setMuteDescription(e.target.value)}
                        className="input"
                      />
                      <span>Mute Duration (minutes)</span>

                      <input
                        type="number"
                        placeholder="Mute Duration (days)"
                        value={muteDuration}
                        onChange={(e) =>
                          setMuteDuration(Number(e.target.value))
                        }
                        className="input"
                      />
                      <Button
                        onClick={handleMuteUser}
                        className="button primary warning"
                        disabled={!muteDescription || muteDuration <= 0}
                      >
                        Mute User
                      </Button>
                      <Button
                        onClick={handleUnMuteUser}
                        className="button  warning"
                        disabled={!muteDescription || muteDuration <= 0}
                      >
                        UnMute User
                      </Button>
                    </div>
                  </CollapsibleSection>

                  <CollapsibleSection title="Balance Actions">
                    <div className="balance-actions">
                      <input
                        type="number"
                        placeholder="Balance"
                        value={balance}
                        onChange={(e) => setBalance(Number(e.target.value))}
                        className="input"
                      />
                      <div className="action-buttons">
                        <Button
                          onClick={() =>
                            handleAction(() =>
                              onCreditOrRemoveBalanceUser(
                                selectedUser.id,
                                balance,
                                true
                              )
                            )
                          }
                          className="button primary"
                          disabled={balance === 0}
                        >
                          Credit Balance
                        </Button>
                        <Button
                          onClick={() =>
                            handleAction(() =>
                              onCreditOrRemoveBalanceUser(
                                selectedUser.id,
                                balance,
                                false
                              )
                            )
                          }
                          className="button "
                          disabled={balance === 0}
                        >
                          Remove Balance
                        </Button>
                      </div>
                    </div>
                  </CollapsibleSection>
                  <CollapsibleSection title="Withdraw Lock Actions">
                    <div className="withdraw-lock-actions">
                      <span>Amount</span>
                      <input
                        type="number"
                        placeholder="Amount"
                        value={lockamount}
                        onChange={(e) => setLockAmount(Number(e.target.value))}
                        className="input"
                      />
                      <span>Duration (minutes)</span>
                      <input
                        type="number"
                        placeholder="Minutes"
                        value={lockWithdrawUserDuration}
                        onChange={(e) =>
                          setLockWithdrawUser(Number(e.target.value))
                        }
                        className="input"
                      />
                      <input
                        type="text"
                        value={descriptionLock}
                        onChange={(e) =>
                          setDescriptionLock(String(e.target.value))
                        }
                        placeholder="Reason"
                        className="input"
                      />
                      <Button
                        onClick={() =>
                          handleAction(() =>
                            onSetLockWithdrawUser(
                              selectedUser.id,
                              lockamount,
                              lockWithdrawUserDuration,
                              false,
                              descriptionLock
                            )
                          )
                        }
                        className="button full-width primary"
                        disabled={
                          lockamount === 0 ||
                          isNaN(lockamount) ||
                          lockWithdrawUserDuration === 0 ||
                          isNaN(lockWithdrawUserDuration) ||
                          !descriptionLock.trim()
                        }
                      >
                        Lock Withdraw
                      </Button>
                    </div>
                  </CollapsibleSection>

                  <CollapsibleSection title="System Message">
                    <div className="system-message">
                      <input
                        type="text"
                        placeholder="Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="input"
                      />
                      <input
                        type="text"
                        placeholder="Room"
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                        className="input"
                      />
                      <Button
                        onClick={() => onSendMessageAsSystem(message, room)}
                        className="button full-width primary"
                      >
                        Send System Message
                      </Button>

                      <div className="rain-actions">
                        <input
                          type="number"
                          value={rainPrize}
                          onChange={(e) => setRainPrize(Number(e.target.value))}
                          className="input"
                        />
                        <Button
                          onClick={() => onCreditPrizeRain(rainPrize)}
                          className="button full-width primary"
                        >
                          Increase Rain Prize
                        </Button>
                      </div>
                    </div>
                  </CollapsibleSection>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
