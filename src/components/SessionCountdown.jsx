import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { getToken, saveRefreshedToken, clearToken } from "../utils/authStorage";
import "./SessionCountdown.css";
import { refreshToken } from "../api/authApi";
import { useToast } from "../contexts/ToastContext";
import { TOAST_TYPES } from "../constants/toastTypes";
import { useAuth } from "../contexts/AuthContext";

const SessionCountdown = () => {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [sessionExpired, setSessionExpired] = useState(false);
  const { showToast } = useToast();

  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    //setSessionExpired(true);
    const token = getToken();

    if (!token) {
      return;
    }

    try {
      const { exp } = jwtDecode(token);

      if (!exp) {
        return;
      }

      const updateCountdown = () => {
        const now = Math.floor(Date.now() / 1000);
        const remaining = Math.max(exp - now, 0);

        setSecondsLeft(remaining);

        if (remaining === 0) {
          setSessionExpired(true);
        }
      };

      updateCountdown();

      const interval = setInterval(updateCountdown, 1000);

      return () => clearInterval(interval);
    } catch (error) {
      console.error("Invalid JWT:", error);
    }
  }, [sessionExpired]);

  /*
   * Refresh session
   */
  const handleRefreshSession = async () => {
    try {
      const response = await refreshToken();
      if (!response) {
        showToast(TOAST_TYPES.ERROR, "Unable to refresh session");
        throw new Error("Unable to refresh session");
      }

      // const data = await response.json();

      // Save the new access token
      saveRefreshedToken(response.access_token);
      // Close modal
      console.log("sertttt", sessionExpired);

      setSessionExpired(false);
      console.log("afterljkl,l", sessionExpired);

      // Restart countdown
      const { exp } = jwtDecode(getToken());

      const now = Math.floor(Date.now() / 1000);

      setSecondsLeft(Math.max(exp - now, 0));
    } catch (error) {
      showToast(TOAST_TYPES.ERROR, "Refresh failed: " + error.message);
      console.error("Refresh failed:", error);

      handleLogout();
    }
  };

  /*
   * Logout
   */
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      showToast(TOAST_TYPES.ERROR, "Logout error: " + error.message);
    } finally {
      clearToken();

      navigate("/login", {
        replace: true,
      });
    }
  };

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const format = (value) => String(value).padStart(2, "0");

  return (
    <>
      <div className="session-countdown">
        {/* HOURS */}
        <div className="time-box">
          <span>{format(hours)}</span>
        </div>

        <span className="time-separator">:</span>

        {/* MINUTES */}
        <div className="time-box">
          <span>{format(minutes)}</span>
        </div>

        <span className="time-separator">:</span>

        {/* SECONDS */}
        <FlipClock value={format(seconds)} />
      </div>

      {/* =========================
          SESSION EXPIRED MODAL
      ========================= */}

      {sessionExpired && (
        <div className="session-modal-overlay">
          <div className="session-modal">
            {/* CLOSE */}
            <button
              type="button"
              className="session-modal-close"
              onClick={handleLogout}
              aria-label="Close"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            {/* ICON */}
            <div className="session-modal-icon">
              <i className="bi bi-clock-history"></i>
            </div>

            <h3>Session expired</h3>

            <p>
              Your session has expired.
              <br />
              Click OK to continue your session.
            </p>

            {/* OK */}
            <button
              type="button"
              className="session-ok-btn"
              onClick={handleRefreshSession}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};

/*
 * =========================================
 * FLIP CLOCK
 * =========================================
 */

const FlipClock = ({ value }) => {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (value === current) {
      return;
    }

    setPrevious(current);
    setCurrent(value);
    setFlipping(true);

    const timer = setTimeout(() => {
      setFlipping(false);
    }, 650);

    return () => clearTimeout(timer);
  }, [value, current]);

  return (
    <div className="flip-clock">
      {/* STATIC TOP */}
      <div className="flip-half flip-top">
        <span>{current}</span>
      </div>

      {/* STATIC BOTTOM */}
      <div className="flip-half flip-bottom">
        <span>{current}</span>
      </div>

      {flipping && (
        <>
          {/* OLD TOP */}
          <div className="flip-half flip-old-top">
            <span>{previous}</span>
          </div>

          {/* NEW BOTTOM */}
          <div className="flip-half flip-new-bottom">
            <span>{current}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default SessionCountdown;
