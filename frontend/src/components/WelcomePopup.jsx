import { useEffect } from "react";

function WelcomePopup({ name, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="welcome-popup">
      <h3>Welcome Back, {name}! 👋</h3>
      <p>
        Hope you're having a productive day.
      </p>
    </div>
  );
}

export default WelcomePopup;