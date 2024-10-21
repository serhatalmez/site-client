import React, { useState, useEffect, useCallback } from "react";
import { useAdminContext } from "@/contexts/AdminPanelContext";
import { Disclosure } from "@headlessui/react";
import { Button } from "@/components/Button/Button";
import "./Dashboard.scss";
import { IUser } from "@/features/user/types";
import {
  ICashierTransaction,
  IGameTransaction,
} from "@/contexts/ProfileContext/types";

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
  const [balance, setBalance] = useState(0);
  const [message, setMessage] = useState("");
  const [room, setRoom] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  const handleUserSelect = useCallback(
    (userId: string) => {
      const user = users.find((u) => u.id === userId);
      setSelectedUser(user || null);
      if (user) {
        onFetchGameTransactionsFromUser(userId);
        onFetchCashierTransactionsFromUser(userId);
      }
    },
    [users, onFetchGameTransactionsFromUser, onFetchCashierTransactionsFromUser]
  );

  // You would need to implement these functions to update the state when the data is fetched
  const updateGameTransactions = useCallback(
    (transactions: IGameTransaction[]) => {
      setGameTransactions(transactions);
    },
    []
  );

  const updateCashierTransactions = useCallback(
    (transactions: ICashierTransaction[]) => {
      setCashierTransactions(transactions);
    },
    []
  );

  const handleCreditBalance = () => {
    if (selectedUser) {
      onCreditOrRemoveBalanceUser(selectedUser.id, balance, true);
    }
  };

  const handleRemoveBalance = () => {
    if (selectedUser) {
      onCreditOrRemoveBalanceUser(selectedUser.id, balance, false);
    }
  };

  const handleBanUser = () => {
    if (selectedUser) {
      onSetBanUser(selectedUser.id, true, new Date(), false, "Banned by admin");
    }
  };

  const handleMuteUser = () => {
    if (selectedUser) {
      onSetMuteUser(selectedUser.id, true, new Date(), false, "Muted by admin");
    }
  };

  const handleLockWithdraw = () => {
    if (selectedUser) {
      onSetLockWithdrawUser(
        selectedUser.id,
        balance,
        new Date(),
        false,
        "Withdraw locked by admin"
      );
    }
  };

  const handleCreditPrizeRain = () => {
    onCreditPrizeRain(balance);
  };

  const handleSendSystemMessage = () => {
    onSendMessageAsSystem(message, room);
  };
  const renderTransactions = (transactions: IGameTransaction[]) => (
    <table className="dashboard__table">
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
  );

  return (
    <div className="dashboard">
      <h1 className="dashboard__title">Admin Dashboard</h1>

      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="dashboard__disclosure-button">
              <span>User Selection</span>
              <span>{open ? "▼" : "▶"}</span>
            </Disclosure.Button>
            <Disclosure.Panel className="dashboard__disclosure-panel">
              {isLoading ? (
                <p>Loading users...</p>
              ) : (
                <select
                  value={selectedUser?.id || ""}
                  onChange={(e) => handleUserSelect(e.target.value)}
                  className="dashboard__select"
                >
                  <option value="">Select a user</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.displayName} ({user.id})
                    </option>
                  ))}
                </select>
              )}
              <Button onClick={fetchUsers} className="dashboard__button">
                Refresh User List
              </Button>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      {selectedUser && (
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="dashboard__disclosure-button">
                <span>User Details</span>
                <span>{open ? "▼" : "▶"}</span>
              </Disclosure.Button>
              <Disclosure.Panel className="dashboard__disclosure-panel">
                <div>
                  <p>Display Name: {selectedUser.displayName}</p>
                  <p>ID: {selectedUser.id}</p>
                </div>
                <div>
                  <p>
                    Avatar: <img src={selectedUser.avatar} alt="avatar" />
                  </p>
                  <p>Role: {selectedUser.role}</p>
                  <p>XP: {selectedUser.xp}</p>
                  <p>Steam ID: {selectedUser.steamId}</p>
                  <p>Trade URL: {selectedUser.tradeUrl}</p>
                  <p>Anonymous: {selectedUser.isAnon ? "Yes" : "No"}</p>
                  <p>
                    Two Factor Enabled:{" "}
                    {selectedUser.twoFactorEnabled ? "Yes" : "No"}
                  </p>
                  {selectedUser.twoFactorNeeded !== undefined && (
                    <p>
                      Two Factor Needed:{" "}
                      {selectedUser.twoFactorNeeded ? "Yes" : "No"}
                    </p>
                  )}
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      )}

      {selectedUser && (
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="dashboard__disclosure-button">
                <span>Game Transactions</span>
                <span>{open ? "▼" : "▶"}</span>
              </Disclosure.Button>
              <Disclosure.Panel className="dashboard__disclosure-panel">
                {renderTransactions(gameTransactions)}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      )}

      {/* Cashier Transactions Disclosure */}
      {selectedUser && (
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="dashboard__disclosure-button">
                <span>Cashier Transactions</span>
                <span>{open ? "▼" : "▶"}</span>
              </Disclosure.Button>
              <Disclosure.Panel className="dashboard__disclosure-panel">
                {renderTransactions(cashierTransactions)}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      )}

      <Disclosure>
        {({ open }) => (
          <>
            <Disclosure.Button className="dashboard__disclosure-button">
              <span>User Actions</span>
              <span>{open ? "▼" : "▶"}</span>
            </Disclosure.Button>
            <Disclosure.Panel className="dashboard__disclosure-panel">
              <Button
                onClick={handleBanUser}
                className="dashboard__button"
                type="danger"
                disabled={!selectedUser}
              >
                Ban User
              </Button>
              <Button
                onClick={handleMuteUser}
                className="dashboard__button"
                type="warning"
                disabled={!selectedUser}
              >
                Mute User
              </Button>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      <Disclosure as="div" className="dashboard__section">
        {({ open }) => (
          <>
            <Disclosure.Button className="dashboard__disclosure-button">
              <span>Balance Actions</span>
              <span>{open ? "▼" : "▶"}</span>
            </Disclosure.Button>
            <Disclosure.Panel className="dashboard__disclosure-panel">
              <input
                type="number"
                placeholder="Balance"
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
                className="dashboard__input"
              />
              <Button
                onClick={handleCreditBalance}
                className="dashboard__button"
                type="success"
                disabled={!selectedUser}
              >
                Credit Balance
              </Button>
              <Button
                onClick={handleRemoveBalance}
                className="dashboard__button"
                type="danger"
                disabled={!selectedUser}
              >
                Remove Balance
              </Button>
              <Button
                onClick={handleLockWithdraw}
                className="dashboard__button"
                type="warning"
                disabled={!selectedUser}
              >
                Lock Withdraw
              </Button>
              <Button
                onClick={handleCreditPrizeRain}
                className="dashboard__button"
              >
                Credit Prize Rain
              </Button>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>

      <Disclosure as="div" className="dashboard__section">
        {({ open }) => (
          <>
            <Disclosure.Button className="dashboard__disclosure-button">
              <span>System Message</span>
              <span>{open ? "▼" : "▶"}</span>
            </Disclosure.Button>
            <Disclosure.Panel className="dashboard__disclosure-panel">
              <input
                type="text"
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="dashboard__input"
              />
              <input
                type="text"
                placeholder="Room"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="dashboard__input"
              />
              <Button
                onClick={handleSendSystemMessage}
                className="dashboard__button"
                type="success"
              >
                Send System Message
              </Button>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </div>
  );
};

export default Dashboard;
