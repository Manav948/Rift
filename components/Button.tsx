import React from 'react';
import styled from 'styled-components';

type ButtonProps = {
  label?: string;
  href?: string;
};

const Button = ({ label = 'Explore Rift', href = '#hero-details' }: ButtonProps) => (
  <StyledWrapper>
    <a className="button" href={href}>
      <span className="content">
        <span>{label}</span>
        <svg className="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </a>
  </StyledWrapper>
);

const StyledWrapper = styled.div`
  .button {
    --border-radius: 15px;
    --border-width: 2px;
    appearance: none;
    position: relative;
    display: inline-flex;
    padding: 1.2em 1.1em;
    border: 0;
    border-radius: var(--border-radius);
    background-color: #212121;
    color: #fff;
    font-family: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    line-height: 1.2;
    text-decoration: none;
    isolation: isolate;
  }

  .button::after {
    --mask-image: linear-gradient(#000, #000);
    --mask-origin: content-box, padding-box;
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    padding: var(--border-width);
    border-radius: var(--border-radius);
    background-image: conic-gradient(
      #488cfb,
      #29dbbc,
      #ddf505,
      #ff9f0e,
      #e440bb,
      #655adc,
      #488cfb
    );
    -webkit-mask-image: var(--mask-image), var(--mask-image);
    mask-image: var(--mask-image), var(--mask-image);
    -webkit-mask-origin: var(--mask-origin);
    mask-origin: var(--mask-origin);
    -webkit-mask-clip: var(--mask-origin);
    mask-clip: var(--mask-origin);
    mask-composite: exclude;
    -webkit-mask-composite: destination-out;
    filter: hue-rotate(0);
    animation: rotate-hue 1.8s linear infinite;
    pointer-events: none;
  }

  .content {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: 12px;
  }

  .arrow {
    display: inline-block;
    width: 1rem;
    height: 1rem;
    transition: transform 220ms ease;
  }

  .button:hover .arrow,
  .button:focus-visible .arrow {
    transform: translate(2px, -2px);
  }

  @keyframes rotate-hue {
    to { filter: hue-rotate(1turn); }
  }

  .button,
  .button::after {
    box-sizing: border-box;
  }

  .button:active {
    --border-width: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    .button::after { animation: none; }
    .arrow { transition: none; }
  }
`;

export default Button;