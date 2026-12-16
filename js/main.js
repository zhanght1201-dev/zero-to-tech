//集中管理其他js文件的export，这样index.html只要<script>这个文件就行
//相当于js与html之间的中间件
import { initNav } from "./nav.js";
import { initCardsAnim } from "./cards.js";
import { initScoreAnim } from "./score.js";

initNav();
initCardsAnim();
initScoreAnim();
