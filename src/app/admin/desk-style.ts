export const deskStyle = `
#rhr-private .r-body:has(.desk){display:block}
#rhr-private .r-body:has(.desk) aside{display:none}
#rhr-private .desk{max-width:1160px;margin:auto}
#rhr-private .desk button{background:none;color:inherit;padding:12px 0;font-size:14px}
#rhr-private .desk button:hover,#rhr-private .desk .on,#rhr-private .desk [aria-pressed=true]{color:#ff6937}
.d-top,.d-bar,.d-actions,.d-tabs{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.d-bar{color:#bbb;font-size:14px;padding:14px 0}
.d-top form button,.d-tabs button{border-bottom:1px solid currentColor!important}
#rhr-private .desk .d-row{width:100%;display:grid;grid-template-columns:6% 1fr auto auto;gap:4%;text-align:left;border-top:1px solid #383838;padding:28px 0}
.d-row strong{font-size:clamp(22px,4vw,60px);letter-spacing:-.05em;overflow-wrap:anywhere}
.d-row span:first-child,.d-row span:nth-child(3){color:#bbb}
.d-edit{border-top:1px solid #444}
.d-edit fieldset{margin:0;padding:0;border:0;min-width:0}
.d-tabs{justify-content:start}
.d-fields{display:grid;grid-template-columns:1fr 1fr;column-gap:24px}
.d-fields label{min-width:0}
.d-fields :is(input,textarea){margin-top:8px}
.d-fields textarea{display:block;color:inherit;font:inherit;width:100%;background:#151515;border:1px solid #494949;border-radius:8px;padding:14px;resize:vertical;line-height:1.6}
.d-fields textarea:focus{outline:2px solid #ff6937}
.wide{grid-column:1/-1}
#rhr-private .d-actions{margin-top:24px}
#rhr-private .d-actions button{border-radius:32px;padding:15px 22px;border:1px solid #777}
#rhr-private .d-actions button:last-child{background:#ff602b;color:#101010;font-weight:bold}
.desk [role=status]:not(:empty){padding:14px 0;color:#ff986f}
@media(max-width:660px){.d-fields{grid-template-columns:100%}#rhr-private .desk .d-row{grid-template-columns:1fr auto auto;gap:12px}.d-row span:first-child{display:none}.d-row span{font-size:12px}.d-actions{gap:8px}}
#rhr-private .desk .d-new{background:#ff602b;color:#111;padding:12px 18px;border-radius:32px;margin-left:auto;font-weight:bold}
.d-cover{display:grid;grid-template-columns: minmax(180px,32%) minmax(0,1fr);align-items:center;gap:24px;margin:22px 0}
.d-cover>div:first-child{background:#181818 center/contain no-repeat;aspect-ratio:2;display:grid;place-items:center;color:#aaa;font-size:14px}
#rhr-private .d-cover label{margin:8px 0}
#rhr-private .d-cover input[type=file]{margin-top:8px;height:auto;padding:12px;cursor:pointer}
#rhr-private .d-cover input::file-selector-button{border:0;padding:8px 12px;color:#eee;background:#383838;border-radius:16px;margin-right:12px;cursor:pointer}
#rhr-private .d-cover input[type=checkbox]{display:inline-block;width:18px;height:18px;vertical-align:middle;accent-color:#ff602b}
.d-cover p{font-size:13px;color:#bbb}
#rhr-private .desk .d-delete{color:#ff957b;margin-top:20px}
@media(max-width:600px){.d-cover{grid-template-columns:100%;gap:8px}#rhr-private .desk .d-new{margin-left:0}}
`;
