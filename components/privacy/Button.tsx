import styled from "styled-components";

const Button = () => {
  return (
    <StyledWrapper>
      <a
        className="button"
        href="https://github.com/dipesht16/Rift"
        target="_blank"
        rel="noreferrer"
        aria-label="Explore the Rift source code on GitHub"
      >
        <span className="button_lg">
          <span className="button_sl" aria-hidden="true" />
          <span className="button_text">Explore the source code</span>
        </span>
      </a>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .button {
    appearance: none;
    position: relative;
    display: inline-block;
    padding: 8px;
    border: none;
    background: none;
    color: #fff;
    cursor: pointer;
    font-size: 14px;
    font-weight: bold;
    text-decoration: none;
    text-transform: uppercase;
    transition: all 0.15s ease;
  }

  .button::before,
  .button::after {
    content: '';
    position: absolute;
    right: 0;
    left: 0;
    height: calc(50% - 5px);
    border: 1px solid #7d8082;
    transition: all 0.15s ease;
    pointer-events: none;
  }

  .button::before {
    top: 0;
    border-bottom-width: 0;
  }

  .button::after {
    bottom: 0;
    border-top-width: 0;
  }

  .button:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }

  .button:active::before,
  .button:active::after {
    right: 3px;
    left: 3px;
  }

  .button:active::before { top: 3px; }
  .button:active::after { bottom: 3px; }

  .button_lg {
    position: relative;
    display: block;
    overflow: hidden;
    padding: 10px 20px;
    background-color: #ff4655;
    color: #fff;
  }

  .button_lg::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0;
    width: 4px;
    height: 4px;
    background-color: #ff4655;
    transition: background-color 0.2s ease;
  }

  .button_sl {
    position: absolute;
    top: 0;
    bottom: -1px;
    left: -8px;
    width: 0;
    background-color: #fff;
    transform: skew(-15deg);
    transition: width 0.2s ease;
  }

  .button_text {
    position: relative;
    transition: color 0.2s ease;
  }

  .button:hover .button_sl,
  .button:focus-visible .button_sl {
    width: calc(100% + 15px);
  }

  .button:hover .button_text,
  .button:focus-visible .button_text {
    color: #111;
  }

  .button:hover .button_lg::after,
  .button:focus-visible .button_lg::after {
    background-color: #fff;
  }

  @media (prefers-reduced-motion: reduce) {
    .button,
    .button_sl,
    .button_text,
    .button_lg::after {
      transition: none;
    }
  }
`;

export default Button;
