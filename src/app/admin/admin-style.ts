export const adminStyle = `
#rhr-private,
#rhr-private * {
  box-sizing: border-box;
}
#rhr-private {
  color-scheme: dark;
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding: 0 5vw;
  background: #0b0b0b;
  color: #f5f4f0;
  font:
    16px/1.5 var(--font-manrope, Arial),
    sans-serif;
}
#rhr-private :is(header, footer, .r-brand, li, button, a) {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
#rhr-private :is(header, footer) {
  position: static;
  width: 100%;
  padding: 28px 0;
  gap: 10px;
  flex-wrap: wrap;
}
#rhr-private header {
  border-bottom: 1px solid #292929;
}
#rhr-private :is(footer, small, .r-caption, .r-brand span) {
  font: 500 11px/1.5 var(--font-ibm-plex-mono, monospace);
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: #aaa;
}
#rhr-private footer {
  border-top: 1px solid #292929;
}
#rhr-private .r-brand {
  gap: 20px;
}
#rhr-private .r-brand span {
  padding-left: 20px;
  border-left: 1px solid #4a4a4a;
  color: inherit;
}
#rhr-private a {
  color: inherit;
  text-decoration: none;
  gap: 10px;
  font-size: 14px;
}
#rhr-private a:hover {
  color: #ff6637;
}
#rhr-private a span {
  font-size: 21px;
}
#rhr-private .r-body {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  align-items: center;
  flex: 1;
  gap: 6vw;
  padding: clamp(36px, 6vh, 90px) 0;
}
#rhr-private aside {
  position: relative;
  isolation: isolate;
  align-self: stretch;
  background:
    linear-gradient(#fff07a00, #0001),
    linear-gradient(90deg, #ffffff08 1px, transparent 1px) center/52px 52px,
    linear-gradient(#ffffff08 1px, transparent 1px) center/52px 52px,
    radial-gradient(ellipse, #252525, #101010 78%);
  min-height: 420px;
}
#rhr-private .r-art {
  position: absolute;
  inset: 4% 4% 7%;
  background: center / contain no-repeat url("/images/admin-titanium.webp");
}
#rhr-private aside i {
  position: absolute;
  width: 13px;
  height: 13px;
  background:
    linear-gradient(#aaa, #aaa) center/1px 100% no-repeat,
    linear-gradient(#aaa, #aaa) center/100% 1px no-repeat;
}
#rhr-private aside i:nth-child(odd) {
  left: 12px;
}
#rhr-private aside i:nth-child(even) {
  right: 12px;
}
#rhr-private aside i:nth-child(-n + 2) {
  top: 12px;
}
#rhr-private aside i:nth-child(n + 3) {
  bottom: 12px;
}
#rhr-private .r-caption {
  position: absolute;
  bottom: 14px;
  text-align: center;
  width: 100%;
  font-size: 10px;
}
#rhr-private .ha-panel {
  width: min(100%, 410px);
  margin: auto;
  min-width: 0;
}
#rhr-private small {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #c7c7c7;
}
#rhr-private small:before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff5722;
}
#rhr-private h1 {
  font:
    600 clamp(60px, 6.5vw, 98px)/1.06 var(--font-space-grotesk, Arial),
    sans-serif;
  letter-spacing: -0.075em;
  margin: 14px 0 38px;
  color: inherit;
}
#rhr-private h1 span {
  color: #ff5722;
}
#rhr-private label {
  display: block;
  margin: 20px 0 8px;
  font-size: 14px;
  font-weight: 500;
}
#rhr-private input {
  display: block;
  width: 100%;
  height: 54px;
  padding: 0 16px;
  font: inherit;
  color: #fafafa;
  background: #151515;
  border: 1px solid #494949;
  border-radius: 8px;
}
#rhr-private input::placeholder {
  color: #929292;
}
#rhr-private .r-field {
  position: relative;
}
#rhr-private .r-field input {
  padding-right: 54px;
}
#rhr-private button {
  cursor: pointer;
  font: inherit;
  border: 0;
}
#rhr-private .r-field button {
  position: absolute;
  inset: 4px 4px 4px auto;
  width: 46px;
  justify-content: center;
  background: transparent;
  color: #bbb;
}
#rhr-private :is(.ha-panel > button, .ha-panel form button) {
  width: 100%;
  margin-top: 30px;
  padding: 0 23px;
  border-radius: 40px;
  background: #ff602b;
  color: #111;
  height: 56px;
  font-weight: 650;
}
#rhr-private :is(.ha-panel > button, .ha-panel form button):hover {
  background: #ff794d;
}
#rhr-private button span {
  font-size: 23px;
}
#rhr-private button:disabled {
  opacity: 0.65;
}
#rhr-private :is(a, input, button):focus-visible {
  outline: 2px solid #ff6937;
  outline-offset: 3px;
}
#rhr-private [role="alert"] {
  margin: 0;
  color: #ff987a;
  font-size: 14px;
}
#rhr-private [role="alert"]:not(:empty) {
  margin-top: 16px;
}
#rhr-private ul {
  padding: 0;
  margin: 0;
}
#rhr-private li {
  border-top: 1px solid #383838;
  padding: 18px 0;
  overflow-wrap: anywhere;
}
#rhr-private li span {
  color: #bbb;
  font-size: 14px;
}
@media (max-width: 800px) {
  #rhr-private .r-body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 24px;
    padding: 30px 0;
  }
  #rhr-private aside {
    min-height: 0;
    height: clamp(106px, 19svh, 180px);
    width: min(100%, 410px);
    align-self: center;
  }
  #rhr-private .r-caption {
    display: none;
  }
  #rhr-private .r-art {
    inset: 0;
  }
  #rhr-private .ha-panel {
    margin: 0;
  }
  #rhr-private h1 {
    margin: 8px 0 22px;
    font-size: 54px;
  }
  #rhr-private :is(header, footer) {
    padding: 18px 0;
  }
  #rhr-private footer {
    font-size: 9px;
    letter-spacing: 0.04em;
  }
  #rhr-private .r-brand {
    gap: 10px;
  }
  #rhr-private .r-brand span {
    padding-left: 10px;
  }
}
@media (max-width: 800px) and (max-height: 710px) {
  #rhr-private aside {
    display: none;
  }
}
`;
