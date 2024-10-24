import React, { useState, useCallback } from "react";
import { useAdminContext } from "@/contexts/AdminPanelContext";
import "./OwnerDashboard.scss";
import {
  EActivityPeriod,
  EActivitySubType,
  EActivityType,
  StatisticsResponse,
} from "@/features/adminPanel/types";

const OwnerDashboard: React.FC = () => {
  const { onFetchStaticsByTime } = useAdminContext();

  // Base states
  const [selectedPeriod, setSelectedPeriod] = useState<EActivityPeriod>(
    EActivityPeriod.DAILY
  );
  const [selectedType, setSelectedType] = useState<EActivityType>(
    EActivityType.GAMES
  );
  const [selectedSubType, setSelectedSubType] = useState<
    EActivitySubType | undefined
  >(undefined);
  const [statistics, setStatistics] = useState<StatisticsResponse | null>(null);
  const [loading, setLoading] = useState(false);

  // Date/Time states
  const [year, setYear] = useState<string>(new Date().getFullYear().toString());
  const [month, setMonth] = useState<string>(
    String(new Date().getMonth() + 1).padStart(2, "0")
  );
  const [day, setDay] = useState<string>(
    String(new Date().getDate()).padStart(2, "0")
  );
  const [hour, setHour] = useState<string>();

  // Get available subtypes based on selected type
  const getAvailableSubTypes = useCallback(() => {
    switch (selectedType) {
      case EActivityType.GAMES:
        return [
          EActivitySubType.ROULETTE,
          EActivitySubType.CRASH,
          EActivitySubType.UPGRADER,
          EActivitySubType.BLACKJACK,
          EActivitySubType.PLINKO,
          EActivitySubType.CASE_BATTLES,
        ];
      case EActivityType.DEPOSITS:
        return [EActivitySubType.FIREBLOCKS, EActivitySubType.SKINSBACK];
      default:
        return [];
    }
  }, [selectedType]);

  // Generate timeKey based on period
  const generateTimeKey = useCallback(() => {
    switch (selectedPeriod) {
      case EActivityPeriod.HOURLY:
        return `${year}-${month}-${day}-${hour}`;
      case EActivityPeriod.DAILY:
        return `${year}-${month}-${day}`;
      case EActivityPeriod.MONTHLY:
        return `${year}-${month}`;
      default:
        return "any";
    }
  }, [selectedPeriod, year, month, day, hour]);

  // Fetch statistics
  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const timeKey = generateTimeKey();
      const response = await onFetchStaticsByTime(
        selectedType,
        timeKey,
        selectedPeriod,
        selectedSubType
      );
      setStatistics(response);
    } catch (error) {
      console.error("Error fetching statistics:", error);
    } finally {
      setLoading(false);
    }
  }, [
    generateTimeKey,
    onFetchStaticsByTime,
    selectedType,
    selectedPeriod,
    selectedSubType,
  ]);

  // Reset subtype when type changes
  const handleTypeChange = (newType: EActivityType) => {
    setSelectedType(newType);
    setSelectedSubType(undefined);
    setStatistics(null);
  };

  // Handle subtype change with proper typing
  const handleSubTypeChange = (value: string) => {
    setSelectedSubType(value ? (value as EActivitySubType) : undefined);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setYear(e.target.value);
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMonth(e.target.value);
  };

  const handleDayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDay(e.target.value);
  };

  const handleHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHour(e.target.value);
  };

  return (
    <div className="owner-dashboard">
      <div className="owner-dashboard__content">
        <h1 className="owner-dashboard__title">Statistics Dashboard</h1>

        {/* Type Selection */}
        <div className="owner-dashboard__form-section">
          <label className="owner-dashboard__section-title">
            Statistic Type
          </label>
          <div className="owner-dashboard__grid">
            <select
              value={selectedType}
              onChange={(e) =>
                handleTypeChange(e.target.value as EActivityType)
              }
              className="owner-dashboard__select"
            >
              {Object.entries(EActivityType).map(([key, value]) => (
                <option key={key} value={value}>
                  {key.charAt(0) + key.slice(1).toLowerCase()}
                </option>
              ))}
            </select>

            {(selectedType === EActivityType.GAMES ||
              selectedType === EActivityType.DEPOSITS) && (
              <select
                value={selectedSubType || ""}
                onChange={(e) => handleSubTypeChange(e.target.value)}
                className="owner-dashboard__select"
              >
                <option value="">Select Type</option>
                {getAvailableSubTypes().map((subType) => (
                  <option key={subType} value={subType}>
                    {subType}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Time Period Selection */}
        <div className="owner-dashboard__form-section">
          <label className="owner-dashboard__section-title">Time Period</label>
          <div className="owner-dashboard__grid">
            <select
              value={selectedPeriod}
              onChange={(e) => {
                setSelectedPeriod(e.target.value as EActivityPeriod);
                setStatistics(null);
              }}
              className="owner-dashboard__select"
            >
              {Object.entries(EActivityPeriod).map(([key, value]) => (
                <option key={key} value={value}>
                  {key.charAt(0) + key.slice(1).toLowerCase()}
                </option>
              ))}
            </select>

            {/* Date/Time Inputs */}
            <div className="owner-dashboard__input-group">
              <input
                type="text"
                value={year}
                onChange={handleYearChange}
                placeholder="YYYY"
                className="owner-dashboard__input"
                maxLength={4}
              />
              {selectedPeriod !== EActivityPeriod.TOTAL && (
                <input
                  type="text"
                  value={month}
                  onChange={handleMonthChange}
                  placeholder="MM"
                  className="owner-dashboard__input"
                  maxLength={2}
                />
              )}
              {(selectedPeriod === EActivityPeriod.DAILY ||
                selectedPeriod === EActivityPeriod.HOURLY) && (
                <input
                  type="text"
                  value={day}
                  onChange={handleDayChange}
                  placeholder="DD"
                  className="owner-dashboard__input"
                  maxLength={2}
                />
              )}
              {selectedPeriod === EActivityPeriod.HOURLY && (
                <input
                  type="text"
                  value={hour}
                  onChange={handleHourChange}
                  placeholder="HH"
                  className="owner-dashboard__input"
                  maxLength={2}
                />
              )}
            </div>
          </div>
        </div>

        {/* Fetch Button */}
        <button
          onClick={fetchStats}
          disabled={loading}
          className="owner-dashboard__fetch-button"
        >
          {loading && <span className="owner-dashboard__loading" />}
          {loading ? "Loading..." : "Fetch Statistics"}
        </button>

        {/* Display Statistics */}
        {statistics?.success && statistics.data && (
          <div className="owner-dashboard__stats-card">
            <h2 className="owner-dashboard__stats-card-header">
              {statistics.data.type}{" "}
              {statistics.data.subType && `- ${statistics.data.subType}`}
            </h2>
            <p className="owner-dashboard__stats-card-period">
              Period: {statistics.data.period} ({statistics.data.timeKey})
            </p>
            <div className="owner-dashboard__stats-card-value">
              {statistics.data.value.toFixed(2)}
            </div>
          </div>
        )}

        <div className="owner-dashboard__last-updated">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  );
};
export default OwnerDashboard;
