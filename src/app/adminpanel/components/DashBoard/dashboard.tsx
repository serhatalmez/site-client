import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useAdminContext } from "@/contexts/AdminPanelContext";
import "./Dashboard.scss";
import {
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";
import { IUser } from "@/features/user/types";
import Image from "next/image";

const Dashboard: React.FC = () => {
  const {
    onFetchAllUsers,
    onFetchGameTransactionsFromUser,
    onFetchCashierTransactionsFromUser,
    onCreditOrRemoveBalanceUser,
    onSetBanUser,
    onSetMuteUser,
    onSetLockWithdrawUser,
    onCreditPrizeRain,
    onSendMessageAsSystem,
  } = useAdminContext();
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
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [activeTransactionTab, setActiveTransactionTab] = useState("game");
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const fetchedUsers = await onFetchAllUsers();
      setUsers(fetchedUsers);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setIsLoading(false);
    }
  };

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

  const handleUserSelectFromDropdown = (user: IUser) => {
    setSelectedUser(user);
    setSearchTerm(user.displayName);
    setIsDropdownOpen(false);
    if (user) {
      onFetchGameTransactionsFromUser(user.id).then(setGameTransactions);
      onFetchCashierTransactionsFromUser(user.id).then(setCashierTransactions);
    }
  };
  const handleBanUser = () => {
    if (selectedUser && banDescription) {
      onSetBanUser(selectedUser.id, true, new Date(), false, banDescription);
      setBanDescription("");
    }
  };

  const handleMuteUser = () => {
    if (selectedUser && muteDescription) {
      onSetMuteUser(selectedUser.id, true, new Date(), false, muteDescription);
      setMuteDescription("");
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

  return (
    <div className="dashboard">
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
          <button onClick={fetchUsers} className="refresh-button">
            Refresh Users
          </button>
        </div>

        {selectedUser && (
          <div className="dashboard-content">
            <div className="tab-list">
              <button
                className={`tab-button ${activeTab === "details" ? "active" : ""}`}
                onClick={() => setActiveTab("details")}
              >
                User Details
              </button>
              <button
                className={`tab-button ${activeTab === "transactions" ? "active" : ""}`}
                onClick={() => setActiveTab("transactions")}
              >
                Transactions
              </button>
              <button
                className={`tab-button ${activeTab === "actions" ? "active" : ""}`}
                onClick={() => setActiveTab("actions")}
              >
                Actions
              </button>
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
                  </div>
                </div>
              )}

              {activeTab === "transactions" && (
                <div className="transactions">
                  <div className="tab-list">
                    <button
                      className={`tab-button ${activeTransactionTab === "game" ? "active" : ""}`}
                      onClick={() => setActiveTransactionTab("game")}
                    >
                      Game Transactions
                    </button>
                    <button
                      className={`tab-button ${activeTransactionTab === "cashier" ? "active" : ""}`}
                      onClick={() => setActiveTransactionTab("cashier")}
                    >
                      Cashier Transactions
                    </button>
                  </div>
                  {activeTransactionTab === "game" &&
                    renderTransactionsTable(gameTransactions)}
                  {activeTransactionTab === "cashier" &&
                    renderTransactionsTable(cashierTransactions)}
                </div>
              )}

              {activeTab === "actions" && (
                <div className="actions">
                  <div className="action-group">
                    <h3>User Restrictions</h3>
                    <div className="action-input-group">
                      <input
                        type="text"
                        placeholder="Ban Description"
                        value={banDescription}
                        onChange={(e) => setBanDescription(e.target.value)}
                        className="input"
                      />
                      <button
                        onClick={handleBanUser}
                        className="button danger"
                        disabled={!banDescription}
                      >
                        Ban User
                      </button>
                    </div>
                    <div className="action-input-group">
                      <input
                        type="text"
                        placeholder="Mute Description"
                        value={muteDescription}
                        onChange={(e) => setMuteDescription(e.target.value)}
                        className="input"
                      />
                      <button
                        onClick={handleMuteUser}
                        className="button warning"
                        disabled={!muteDescription}
                      >
                        Mute User
                      </button>
                    </div>
                  </div>

                  <div className="action-group">
                    <h3>Balance Actions</h3>
                    <div className="balance-actions">
                      <input
                        type="number"
                        placeholder="Balance"
                        value={balance}
                        onChange={(e) => setBalance(Number(e.target.value))}
                        className="input"
                      />
                      <div className="action-buttons">
                        <button
                          onClick={() =>
                            handleAction(() =>
                              onCreditOrRemoveBalanceUser(
                                selectedUser.id,
                                balance,
                                true
                              )
                            )
                          }
                          className="button"
                        >
                          Credit Balance
                        </button>
                        <button
                          onClick={() =>
                            handleAction(() =>
                              onCreditOrRemoveBalanceUser(
                                selectedUser.id,
                                balance,
                                false
                              )
                            )
                          }
                          className="button"
                        >
                          Remove Balance
                        </button>
                      </div>
                      <button
                        onClick={() =>
                          handleAction(() =>
                            onSetLockWithdrawUser(
                              selectedUser.id,
                              balance,
                              new Date(),
                              false,
                              "Withdraw locked by admin"
                            )
                          )
                        }
                        className="button full-width"
                      >
                        Lock Withdraw
                      </button>
                    </div>
                  </div>

                  <div className="action-group">
                    <h3>System Message</h3>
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
                      <button
                        onClick={() => onSendMessageAsSystem(message, room)}
                        className="button full-width"
                      >
                        Send System Message
                      </button>
                    </div>
                  </div>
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
