import {mountSyntheticPanel} from "./synthetic-display/panel.mjs";
mountSyntheticPanel(document.getElementById("synthetic-display-panel"),{
  resetSources:["reset","ce-reset","wrist-disconnect","arch-reset","arch-link-disconnect","arch-link-drop"]
    .map(id=>document.getElementById(id))
});
