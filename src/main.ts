import "./main.css";
import { initMap, startMap } from "./map/map";
import { initTheme } from "./theme/theme";
import { initDetail } from "./ui/detail";
import { initDock } from "./ui/dock";
import { initPeek } from "./ui/peek";

initDetail();
initDock();
initPeek();
initMap();

// Os módulos acima ouvem a troca de tema, então o primeiro tema só é aplicado agora.
initTheme();
startMap();
