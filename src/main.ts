import "./main.css";
import { initLang } from "./i18n/i18n";
import { initMap, startMap } from "./map/map";
import { initTheme } from "./theme/theme";
import { initDetail } from "./ui/detail";
import { initDock } from "./ui/dock";
import { initPeek } from "./ui/peek";
import { initTopnav } from "./ui/topnav";

initDetail();
initDock();
initTopnav();
initPeek();
initMap();

// Os módulos acima ouvem a troca de idioma e de tema, então os dois só são aplicados agora.
initLang();
initTheme();
startMap();
