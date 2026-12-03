.sheet {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: none;
}
.sheet.open { display: block; }
.sheet-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(3,18,31,.62);
  backdrop-filter: blur(6px);
}
.sheet-dialog {
  position: absolute;
  width: min(680px, calc(100% - 32px));
  max-height: calc(100vh - 80px);
  overflow: auto;
  right: 50%;
  top: 50%;
  transform: translate(50%, -50%);
  border-radius: 26px;
  background: var(--cream);
  color: var(--text);
  padding: 38px;
  box-shadow: 0 30px 100px rgba(0,0,0,.35);
}
.close {
  position: absolute;
  left: 18px;
  top: 14px;
  border: 0;
  background: transparent;
  color: var(--text);
  font-size: 34px;
  cursor: pointer;
}
.sheet-kicker { color: var(--gold); }
.sheet-dialog h2 { margin: 4px 0 22px; font-size: 36px; }
.zekr {
  padding: 24px;
  border-radius: 18px;
  text-align: center;
  background: var(--glass);
  border: 1px solid rgba(205,165,90,.24);
}
.zekr p { font-size: 25px; line-height: 2; }
.counter {
  border: 0;
  border-radius: 999px;
  padding: 10px 24px;
  color: white;
  background: var(--ink-2);
  font-family: inherit;
  cursor: pointer;
}

@media (max-width: 850px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
  .moon { right: 15px; }
}

@media (max-width: 560px) {
  .app { width: calc(100% - 20px); padding-top: 10px; }
  .hero { height: 140px; }
  .prayer-card { width: calc(100% - 24px); padding: 15px; }
  .grid { grid-template-columns: 1fr; }
  .tile { min-height: 92px; }
  .section-title small { display: none; }
  .countdown { min-width: 58px; }
  .moon { font-size: 60px; }
  .sheet-dialog { padding: 28px 18px; }
}
