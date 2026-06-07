import { useState, useRef, useEffect } from "react";
import styles from "./Navbar.module.css";
import { FONTS } from "../hooks/useTheme";
import MoonIcon from "../assets/Moon.png";

function BookIcon() {
  return (
    <svg width="34" height="38" viewBox="0 0 34 38" fill="none" aria-hidden="true">
      <path
        d="M1 33V5a4 4 0 0 1 4-4h25v30H5a4 4 0 0 0-4 4zm0 0a4 4 0 0 0 4 4h25"
        stroke="#757575"
        strokeWidth="1.5"
      />
      <path
        d="M13 10l4 8 4-8M13 18h8"
        stroke="#757575"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <label className={styles.toggle} aria-label="Toggle dark mode">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className={styles.toggleTrack} />
      <span className={styles.toggleThumb} />
    </label>
  );
}

export default function Navbar({ dark, onDarkToggle, fontKey, onFontChange }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggleDropdown = () => {
    setDropdownOpen((current) => !current);
  };

  const handleFontSelect = (key) => {
    onFontChange(key);
    setDropdownOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <BookIcon />
      </div>

      <div className={styles.navRight}>
        <div className={styles.fontDropdown} ref={dropdownRef}>
          <button
            type="button"
            className={`${styles.fontToggle} ${dropdownOpen ? styles.open : ""}`}
            onClick={handleToggleDropdown}
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
          >
            <span>{FONTS[fontKey].label}</span>
          </button>

          {dropdownOpen && (
            <ul className={styles.fontOptions} role="listbox">
              {Object.entries(FONTS).map(([key, { label }]) => (
                <li
                  key={key}
                  role="option"
                  aria-selected={fontKey === key}
                  className={`${styles.fontOption} ${fontKey === key ? styles.fontOptionSelected : ""}`}
                  onClick={() => handleFontSelect(key)}
                >
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.divider} />

        <div className={styles.modeControls}>
          <Toggle checked={dark} onChange={onDarkToggle} />
          <img src={MoonIcon} alt="Dark mode" className={styles.modeIcon} />
        </div>
      </div>
    </nav>
  );
}