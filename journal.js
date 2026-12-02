"use strict";

const stops = [
  {"name":"St. Moritz","title":"St. Moritz","zh":"圣莫里茨","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"St. Moritz","district":"St. Moritz, Switzerland","lat":46.4908,"lon":9.8355,"photo":"assets/travel/st-moritz.webp","photoAlt":"Snow-covered rooftops overlook a dark blue lake and sunlit Alpine peaks."},
  {"name":"Jungfrau","title":"Jungfrau","zh":"少女峰","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"Jungfrau","district":"Jungfrau, Switzerland","lat":46.5367,"lon":7.9626,"photo":"assets/travel/jungfrau.webp","photoAlt":"A glacier stretches between snowy peaks below a building on the mountainside."},
  {"name":"Geneva","title":"Geneva","zh":"日内瓦","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"Geneva","district":"Geneva, Switzerland","lat":46.2044,"lon":6.1432,"photo":"assets/travel/geneva.webp","photoAlt":"The Jet d’Eau rises above Lake Geneva, with the waterfront behind it."},
  {"name":"St. Gallen","title":"St. Gallen","zh":"圣加仑","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"St. Gallen","district":"St. Gallen, Switzerland","lat":47.4245,"lon":9.3767,"photo":"assets/travel/st-gallen.webp","photoAlt":"A Swiss flag flies beside a wooden hut on a cliff above a green valley."},
  {"name":"Florence","title":"Florence","zh":"佛罗伦萨","code":"IT","country":"Italy","region":"Europe","regionZh":"欧洲","town":"Florence","district":"Florence, Italy","lat":43.7696,"lon":11.2558,"photo":"assets/travel/florence.webp","photoAlt":"An upward view of the carved marble façade of Florence Cathedral and its bell tower."},
  {"name":"Rome","title":"Rome","zh":"罗马","code":"IT","country":"Italy","region":"Europe","regionZh":"欧洲","town":"Rome","district":"Rome, Italy","lat":41.9028,"lon":12.4964,"photo":"assets/travel/rome.webp","photoAlt":"Raphael’s The School of Athens fills an arch beneath a painted ceiling."},
  {"name":"Venice","title":"Venice","zh":"威尼斯","code":"IT","country":"Italy","region":"Europe","regionZh":"欧洲","town":"Venice","district":"Venice, Italy","lat":45.4408,"lon":12.3155,"photo":"assets/travel/venice.webp","photoAlt":"Boats follow the curve of the Grand Canal past waterfront houses and red awnings."},
  {"name":"Vienna","title":"Vienna","zh":"维也纳","code":"AT","country":"Austria","region":"Europe","regionZh":"欧洲","town":"Vienna","district":"Vienna, Austria","lat":48.2082,"lon":16.3738,"photo":"assets/travel/vienna.webp","photoAlt":"Orchestral musicians stand beneath the chandeliers of Vienna’s Golden Hall."},
  {"name":"Budapest","title":"Budapest","zh":"布达佩斯","code":"HU","country":"Hungary","region":"Europe","regionZh":"欧洲","town":"Budapest","district":"Budapest, Hungary","lat":47.4979,"lon":19.0402,"photo":"assets/travel/budapest.webp","photoAlt":"The green ironwork of Liberty Bridge frames a view toward the riverbank."},
  {"name":"Nice","title":"Nice","zh":"尼斯","code":"FR","country":"France","region":"Europe","regionZh":"欧洲","town":"Nice","district":"Nice, France","lat":43.7102,"lon":7.262,"photo":"assets/travel/nice.webp","photoAlt":"The blue bay curves along a pale beach and the waterfront in Nice."},
  {"name":"Barcelona","title":"Barcelona","zh":"巴塞罗那","code":"ES","country":"Spain","region":"Europe","regionZh":"欧洲","town":"Barcelona","district":"Barcelona, Spain","lat":41.3851,"lon":2.1734,"photo":"assets/travel/barcelona.webp","photoAlt":"Stained-glass windows cast red and amber light across the walls of the Sagrada Família."},
  {"name":"Colmar","title":"Colmar","zh":"科尔马","code":"FR","country":"France","region":"Europe","regionZh":"欧洲","town":"Colmar","district":"Colmar, France","lat":48.0794,"lon":7.3585,"photo":"assets/travel/colmar.webp","photoAlt":"Flower boxes hang from half-timbered houses reflected in a narrow canal."},
  {"name":"Prague","title":"Prague","zh":"布拉格","code":"CZ","country":"Czechia","region":"Europe","regionZh":"欧洲","town":"Prague","district":"Prague, Czechia","lat":50.0755,"lon":14.4378,"photo":"assets/travel/prague.webp","photoAlt":"The blue and gold dials of Prague’s astronomical clock on the Old Town Hall tower."},
  {"name":"London","title":"London","zh":"伦敦","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"London","district":"London, United Kingdom","lat":51.5074,"lon":-0.1278,"photo":"assets/travel/london.webp","photoAlt":"A portrait beside the Thames, with Big Ben and Westminster Bridge across the water."},
  {"name":"Cambridge","title":"Cambridge","zh":"剑桥","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Cambridge","district":"Cambridge, United Kingdom","lat":52.2053,"lon":0.1218,"photo":"assets/travel/cambridge.webp","photoAlt":"A punt glides past a weeping willow on the River Cam."},
  {"name":"Oxford","title":"Oxford","zh":"牛津","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Oxford","district":"Oxford, United Kingdom","lat":51.752,"lon":-1.2577,"photo":"assets/travel/oxford.webp","photoAlt":"Stone college quadrangles and spires rise above the rooftops of Oxford."},
  {"name":"Bath","title":"Bath","zh":"巴斯","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Bath","district":"Bath, United Kingdom","lat":51.3811,"lon":-2.359,"photo":"assets/travel/bath.webp","photoAlt":"A row of honey-coloured townhouses borders a lawn where people walk and play."},
  {"name":"Cornwall","title":"Cornwall","zh":"康沃尔","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Cornwall","district":"Cornwall, United Kingdom","lat":50.27,"lon":-4.9,"coordinateScope":"approximate regional center","photo":"assets/travel/cornwall.webp","photoAlt":"Steps at the open-air Minack Theatre wind between flowers above a turquoise cove."},
  {"name":"Lake District","title":"Lake District","zh":"英国湖区","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Lake District","district":"Lake District, United Kingdom","lat":54.46,"lon":-3.1,"coordinateScope":"approximate regional center","photo":"assets/travel/lake-district.webp","photoAlt":"Wooden rowing boats rest by the shore while geese cross the lake."},
  {"name":"Edinburgh","title":"Edinburgh","zh":"爱丁堡","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Edinburgh","district":"Edinburgh, United Kingdom","lat":55.9533,"lon":-3.1883,"photo":"assets/travel/edinburgh.webp","photoAlt":"Visitors stand between the columns on Calton Hill, silhouetted against the sunset."},
  {"name":"New York","title":"New York","zh":"纽约","code":"US","country":"United States","region":"North America","regionZh":"北美","town":"New York","district":"New York, United States","lat":40.7128,"lon":-74.006,"photo":"assets/travel/new-york.webp","photoAlt":"Van Gogh’s The Starry Night, framed on a gallery wall in New York."},
  {"name":"San Francisco","title":"San Francisco","zh":"旧金山","code":"US","country":"United States","region":"North America","regionZh":"北美","town":"San Francisco","district":"San Francisco, United States","lat":37.7749,"lon":-122.4194,"photo":"assets/travel/san-francisco.webp","photoAlt":"The Golden Gate Bridge spans the blue water with San Francisco beyond it."},
  {"name":"Tekapo","title":"Tekapo","zh":"蒂卡波","code":"NZ","country":"New Zealand","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Tekapo","district":"Tekapo, New Zealand","lat":-44.004,"lon":170.477,"photo":"assets/travel/tekapo.webp","photoAlt":"A small stone church stands on the shore of Lake Tekapo below broad grey mountains."},
  {"name":"Wānaka","title":"Wānaka","zh":"瓦纳卡","code":"NZ","country":"New Zealand","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Wānaka","district":"Wānaka, New Zealand","lat":-44.7,"lon":169.1333,"photo":"assets/travel/wanaka.webp","photoAlt":"A portrait on a grass path between rows of lavender, with hills in the distance."},
  {"name":"Queenstown","title":"Queenstown","zh":"皇后镇","code":"NZ","country":"New Zealand","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Queenstown","district":"Queenstown, New Zealand","lat":-45.0312,"lon":168.6626,"photo":"assets/travel/queenstown.webp","photoAlt":"A view from above Queenstown across Lake Wakatipu to a jagged mountain range."},
  {"name":"Sydney","title":"Sydney","zh":"悉尼","code":"AU","country":"Australia","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Sydney","district":"Sydney, Australia","lat":-33.8688,"lon":151.2093,"photo":"assets/travel/sydney.webp","photoAlt":"Sydney Harbour Bridge and the white sails of the Opera House face each other across the water."},
  {"name":"Melbourne","title":"Melbourne","zh":"墨尔本","code":"AU","country":"Australia","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Melbourne","district":"Melbourne, Australia","lat":-37.8136,"lon":144.9631,"photo":"assets/travel/melbourne.webp","photoAlt":"The Melbourne skyline rises across the bay beyond a coastal path."},
  {"name":"Singapore","title":"Singapore","zh":"新加坡","code":"SG","country":"Singapore","region":"Southeast Asia","regionZh":"东南亚","town":"Singapore","district":"Singapore","lat":1.3521,"lon":103.8198,"photo":"assets/travel/singapore.webp","photoAlt":"A Christmas tree stands in front of the indoor waterfall at Jewel Changi Airport."},
  {"name":"Penang","title":"Penang","zh":"槟城","code":"MY","country":"Malaysia","region":"Southeast Asia","regionZh":"东南亚","town":"Penang","district":"Penang, Malaysia","lat":5.38,"lon":100.35,"coordinateScope":"approximate regional center","photo":"assets/travel/penang.webp","photoAlt":"An open Black Thorn durian shows its golden flesh."},
  {"name":"Phuket","title":"Phuket","zh":"普吉岛","code":"TH","country":"Thailand","region":"Southeast Asia","regionZh":"东南亚","town":"Phuket","district":"Phuket, Thailand","lat":7.95,"lon":98.34,"coordinateScope":"approximate regional center","photo":"assets/travel/phuket.webp","photoAlt":"Orange and crimson sunset clouds stretch over the sea."},
  {"name":"Chiang Mai","title":"Chiang Mai","zh":"清迈","code":"TH","country":"Thailand","region":"Southeast Asia","regionZh":"东南亚","town":"Chiang Mai","district":"Chiang Mai, Thailand","lat":18.7883,"lon":98.9853,"photo":"assets/travel/chiang-mai.webp","photoAlt":"A woman sits in the shade beside the Mama Tasty bakery stall."},
  {"name":"Xinjiang","title":"Xinjiang","zh":"新疆","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Xinjiang","district":"Xinjiang, China","lat":42.0,"lon":85.0,"coordinateScope":"approximate regional center","photo":"assets/travel/xinjiang.webp","photoAlt":"A stream winds through a green valley beneath a rocky, snow-dusted ridge."},
  {"name":"Dali","title":"Dali","zh":"大理","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Dali","district":"Dali, China","lat":25.6065,"lon":100.2676,"photo":"assets/travel/dali.webp","photoAlt":"A woman stands beside a fallen tree at the edge of a grove."},
  {"name":"Lugu Lake","title":"Lugu Lake","zh":"泸沽湖","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Lugu Lake","district":"Lugu Lake, China","lat":27.7042,"lon":100.7852,"photo":"assets/travel/lugu-lake.webp","photoAlt":"Clouds reflect in a pool on a terrace overlooking the lake and mountains."},
  {"name":"Kunming","title":"Kunming","zh":"昆明","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Kunming","district":"Kunming, China","lat":25.0389,"lon":102.7183,"photo":"assets/travel/kunming.webp","photoAlt":"Peppers, ginger and leafy greens fill market stalls under blue cloth canopies."},
  {"name":"Jingdezhen","title":"Jingdezhen","zh":"景德镇","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Jingdezhen","district":"Jingdezhen, China","lat":29.2687,"lon":117.1784,"photo":"assets/travel/jingdezhen.webp","photoAlt":"A woman in a grey apron points to a small piece on a table of handmade pottery."},
  {"name":"Taipei","title":"Taipei","zh":"台北","code":"TW","country":"Taiwan","region":"Taiwan","regionZh":"台湾","town":"Taipei","district":"Taipei, Taiwan","lat":25.033,"lon":121.5654,"photo":"assets/travel/taipei.webp","photoAlt":"A pale blue ceramic basin sits beside a dark fitted case and a book in a museum display."},
  {"name":"Hualien","title":"Hualien","zh":"花莲","code":"TW","country":"Taiwan","region":"Taiwan","regionZh":"台湾","town":"Hualien","district":"Hualien, Taiwan","lat":23.9872,"lon":121.6015,"photo":"assets/travel/hualien.webp","photoAlt":"A forested cliff drops to a narrow beach and turquoise waves."},
  {"name":"Tainan","title":"Tainan","zh":"台南","code":"TW","country":"Taiwan","region":"Taiwan","regionZh":"台湾","town":"Tainan","district":"Tainan, Taiwan","lat":22.9999,"lon":120.2269,"photo":"assets/travel/tainan.webp","photoAlt":"A street mirror decorated with cartoons and milk tea lettering reflects a visitor holding a drink."},
  {"name":"Takamatsu","title":"Takamatsu","zh":"高松","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Takamatsu","district":"Takamatsu, Japan","lat":34.3428,"lon":134.0466,"photo":"assets/travel/takamatsu.webp","photoAlt":"A long covered ferry pier extends into the blue water of the harbour."},
  {"name":"Kobe","title":"Kobe","zh":"神户","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Kobe","district":"Kobe, Japan","lat":34.6901,"lon":135.1955,"photo":"assets/travel/kobe.webp","photoAlt":"Wooden labels mark five cuts of marbled beef arranged on a narrow platter."},
  {"name":"Kyoto","title":"Kyoto","zh":"京都","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Kyoto","district":"Kyoto, Japan","lat":35.0116,"lon":135.7681,"photo":"assets/travel/kyoto.webp","photoAlt":"Sunlight catches the red and orange maple leaves beside a temple."},
  {"name":"Hakone","title":"Hakone","zh":"箱根","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Hakone","district":"Hakone, Japan","lat":35.2324,"lon":139.1069,"photo":"assets/travel/hakone.webp","photoAlt":"A red torii gate stands on the shore of Lake Ashi, with Mount Fuji beyond and a ship in the foreground."},
  {"name":"Tokyo","title":"Tokyo","zh":"东京","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Tokyo","district":"Tokyo, Japan","lat":35.6762,"lon":139.6503,"photo":"assets/travel/tokyo.webp","photoAlt":"Tokyo Tower glows orange and gold against the night sky."},
  {"name":"Mount Fuji","title":"Mount Fuji","zh":"富士山","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Mount Fuji","district":"Mount Fuji, Japan","lat":35.3606,"lon":138.7274,"photo":"assets/travel/mount-fuji.webp","photoAlt":"Maple leaves frame a view of Mount Fuji across Lake Kawaguchi."},
  {"name":"Shirahama","title":"Shirahama","zh":"白滨町","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Shirahama","district":"Shirahama, Japan","lat":33.6781,"lon":135.3481,"photo":"assets/travel/shirahama.webp","photoAlt":"Waves break against the ledges below a sheer coastal cliff."},
  {"name":"Sapporo","title":"Sapporo","zh":"札幌","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Sapporo","district":"Hokkaido, Japan","lat":43.0618,"lon":141.3545,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/sapporo.webp","photoAlt":"A streetlamp shines through snow-covered branches and red autumn leaves."},
  {"name":"Otaru","title":"Otaru","zh":"小樽","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Otaru","district":"Hokkaido, Japan","lat":43.1907,"lon":140.9947,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/otaru.webp","photoAlt":"A cream-covered slice of cake topped with a strawberry sits on a LeTAO plate with ice cream."},
  {"name":"Asahikawa","title":"Asahikawa","zh":"旭川","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Asahikawa","district":"Hokkaido, Japan","lat":43.7706,"lon":142.3649,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/asahikawa.webp","photoAlt":"A tall Christmas light display glows blue and white outside the shopping centre."},
  {"name":"Biei","title":"Biei","zh":"美瑛","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Biei","district":"Hokkaido, Japan","lat":43.5883,"lon":142.4669,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/biei.webp","photoAlt":"Snow covers the rooftops, fields and distant mountain range under a clear blue sky."}
];

const $ = id => document.getElementById(id);
const svgNS = "http://www.w3.org/2000/svg";
function svg(tag, attrs, parent) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  if(parent) parent.append(node);
  return node;
}
const limit = (n,min=0,max=1) => Math.min(max,Math.max(min,n));
const ease = t => t*t*(3-2*t);
const radians = Math.PI/180;
const mercator = lat => -Math.log(Math.tan(Math.PI/4+lat*radians/2))/radians;
const indexText = i => String(i+1).padStart(2,"0");
// Keep neighboring places in the nearest copy of the world map.
// This makes the Pacific crossing continuous at the international date line.
const points = stops.reduce((result, s) => {
  const previous = result[result.length - 1];
  const x = previous ? s.lon + 360 * Math.round((previous.x - s.lon) / 360) : s.lon;
  result.push({x, y:mercator(s.lat)});
  return result;
}, []);
$("journey").style.height = (100 + (stops.length - 1) * 110) + "svh";
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobile = window.matchMedia("(max-width:720px)");
const map = $("atlas");
const camera = $("camera");
const trails = [];
const regionRail = $("region-rail");
const regionStops = new Map();
const regionButtons = [];
const placeButtons = [];
const placeGroups = new Map();
const placeSubgroups = new Map();
const markerNodes = [];
const footprintNodes = [];
const textNodes = [];
let width=0, height=0, active=-1, request=0;
const countryLabels=[
 ["UNITED STATES",-99,39,1],["CANADA",-108,55,1],["North Pacific Ocean",-159,29,3],["South Pacific Ocean",-150,-25,3],["SWITZERLAND",8.2,46.8],["MALAYSIA",102.5,4.5],["SINGAPORE",103.82,1.35],["TAIWAN",121,23.7],
 ["FRANCE",1.4,46.4],["GERMANY",10.8,51.6],["ITALY",12.9,43.1],["SPAIN",-3.4,40.2],["PORTUGAL",-8,39.6],["CZECHIA",15.6,49.75],["AUSTRIA",14,47.3],["BELGIUM",4.65,50.7],["POLAND",19,52.4],["HUNGARY",19.2,47.1],["ROMANIA",25,45.8],["SCOTLAND",-4.6,56.6],["IRELAND",-8.2,53.2],["NORWAY",9,61],["SWEDEN",15,62],["DENMARK",9.6,56.3],["GREECE",22,39],["TÜRKIYE",34,39],["UKRAINE",31,49],["NORTH AFRICA",9,29,1],["Central Asia",68,44,1],["INDIA",78,22],["MONGOLIA",102,46],["CHINA",104.3,35],["SOUTH KOREA",127.5,36.8],["JAPAN",139.7,37.3],["VIETNAM",108,14.8],["THAILAND",101.2,16.3],["CAMBODIA",105,12.5],["LAOS",103,19.2],["MYANMAR",95,21],["INDONESIA",115,-7],["AUSTRALIA",134,-25,1],["NEW ZEALAND",170,-43],["TASMANIA",146.9,-42.1],["Atlantic Ocean",-19,46,3],["North Sea",2,55.7,3],["Mediterranean Sea",7.2,38.8,3],["Sea of Japan",134.9,39.6,3],["Pacific Ocean",156,25,3],["Bay of Bengal",89,14.7,3],["Gulf of Thailand",101.8,10,3],["Indian Ocean",91,-17,3],["Tasman Sea",155.2,-39.8,3],["Great Australian Bight",132,-34.5,3]
];
for(const [name,lon,lat,type] of countryLabels){
  const node=svg("text",{"text-anchor":"middle","font-family":type===3?"Georgia,serif":"Arial,sans-serif","font-style":type===3?"italic":"normal","letter-spacing":type===3?".075em":".18em",fill:type===3?"#457a7a":"#487061"},$("labels"));
  node.textContent=name;
  textNodes.push({node,x:lon,y:mercator(lat),type:type||0});
}

// Three flat color planes echo the mountain illustration on the home page.
function ridge(start,end,count,seed) {
  let face = "", shadow = "", snow = "";
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const x = start[0] + (end[0] - start[0]) * t + .13 * Math.sin((i + seed) * 12.19);
    const lat = start[1] + (end[1] - start[1]) * t + .19 * Math.sin(i * 2.3 + seed);
    const y = mercator(lat);
    const h = .16 + .14 * (1 + Math.sin(i * 2.49 + seed));
    const w = h * .84;
    const peak = y - h;
    face += `M ${x-w} ${y} L ${x} ${peak} L ${x+w} ${y} Z `;
    shadow += `M ${x} ${peak} L ${x+w} ${y} H ${x} Z `;
    snow += `M ${x-w*.37} ${peak+h*.37} L ${x} ${peak} l ${w*.38} ${h*.38} l ${-w*.23} ${-h*.06} l ${-w*.13} ${h*.12} l ${-w*.06} ${-h*.11} Z `;
  }
  for (const [d, fill] of [[face,"#78bcb0"],[shadow,"#54a79e"],[snow,"#fff0cc"]]) {
    svg("path", {d, fill, opacity:".93"}, $("mountains"));
  }
}
[[[5.8,44.9],[7.2,45.9],10,1],[[7.1,45.8],[13.6,47.1],27,2],[[7.2,46.12],[12.9,47.38],24,3],[[-1,42.8],[2.7,42.5],18,7],[[10,44.3],[14.4,41.1],20,4],[[75,34.7],[97,28.3],44,7],[[137.2,35.4],[138.2,36.8],11,6],[[98.4,18.5],[98.9,15],11,8],[[145.6,-37.7],[148,-36.4],17,5]].forEach(args=>ridge(...args));

// Repeat the existing illustration rather than changing its artwork.
for (const shift of [-360, 360]) {
  const landCopy = svg("use", {href:"#land", x:shift});
  $("land").parentNode.insertBefore(landCopy, $("land").nextSibling);
  camera.insertBefore(svg("use", {href:"#mountains", x:shift}), $("journey-lines"));
}
const gridPlane = $("land").parentNode.querySelector("rect");
gridPlane.setAttribute("x", -540);
gridPlane.setAttribute("width", 1080);

for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1], dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  const curve=.105;
  const mid={x:(a.x+b.x)/2+Math.sign(dx||1)*dy*curve,y:(a.y+b.y)/2-Math.abs(dx)*curve};
  const path="M"+a.x+" "+a.y+" Q"+mid.x+" "+mid.y+" "+b.x+" "+b.y;
  const guide=svg("path",{d:path,fill:"none",stroke:"#578778","stroke-opacity":".65","stroke-width":"1.1","stroke-dasharray":"2 6","vector-effect":"non-scaling-stroke"},$("journey-lines"));
  const ink=svg("path",{d:path,fill:"none",stroke:"#b2593d","stroke-opacity":".6","stroke-width":"1.45","vector-effect":"non-scaling-stroke",pathLength:"1","stroke-dasharray":"1 1"},$("journey-lines"));
  trails.push({a,b,mid,d,guide,ink,length:guide.getTotalLength()});
}
for(let i=0;i<72;i++) footprintNodes.push(svg("use",{href:"#boot"},$("steps")));
for(const [i,s] of stops.entries()){
  const group=svg("g",{},$("pins"));
  const halo=svg("circle",{r:13,fill:"#fff3d4","fill-opacity":".78",stroke:"#cf6742","stroke-opacity":".68","stroke-width":1},group);
  const dot=svg("circle",{r:5.8,fill:"#ac5237",stroke:"#fff7db","stroke-width":1.8},group);
  const tag=svg("g",{},group);
  const rect=svg("rect",{x:16,y:-12,height:25,rx:2,fill:"#fff9e7","fill-opacity":".96",stroke:"#83ab99","stroke-width":.8},tag);
  const label=svg("text",{x:24,y:5,fill:"#174e4c","font-family":"Georgia,serif","font-size":15,"font-style":"italic"},tag);
  label.textContent=s.town;rect.setAttribute("width",label.getComputedTextLength()+17);
  markerNodes.push({group,halo,dot,tag});
  if (!placeGroups.has(s.region)) {
    const item = document.createElement("li");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const names = document.createElement("span");
    const heading = document.createElement("strong");
    const translation = document.createElement("small");
    const amount = document.createElement("span");
    const list = document.createElement("ol");
    details.className = "route-group";
    details.open = placeGroups.size === 0;
    names.className = "route-group-name";
    heading.textContent = s.region;
    translation.textContent = s.regionZh;
    translation.lang = "zh-CN";
    names.append(heading, translation);
    amount.className = "route-group-count";
    const total = stops.filter(place => place.region === s.region).length;
    amount.textContent = total + " places";
    summary.append(names, amount);
    details.append(summary, list);
    item.append(details);
    $("route-list").append(item);
    placeGroups.set(s.region, {details, list});
  }
  let list = placeGroups.get(s.region).list;
  if (s.subgroup) {
    const key = s.region + "/" + s.subgroup;
    if (!placeSubgroups.has(key)) {
      const item = document.createElement("li");
      const heading = document.createElement("h3");
      const translated = document.createElement("span");
      const children = document.createElement("ol");
      item.className = "route-subgroup";
      heading.textContent = s.subgroup + " ";
      translated.textContent = s.subgroupZh;
      translated.lang = "zh-CN";
      heading.append(translated);
      item.append(heading, children);
      list.append(item);
      placeSubgroups.set(key, children);
    }
    list = placeSubgroups.get(key);
  }
  const li = document.createElement("li");
  const indexBtn = document.createElement("button");
  const number = document.createElement("small");
  const name = document.createElement("span");
  const translated = document.createElement("small");
  indexBtn.type = "button";
  indexBtn.className = "index-stop";
  indexBtn.dataset.stopIndex = String(i);
  number.textContent = indexText(i);
  number.setAttribute("aria-hidden", "true");
  name.className = "index-place-name";
  name.textContent = s.name;
  translated.textContent = s.zh;
  translated.lang = "zh-CN";
  name.append(translated);
  indexBtn.append(number, name);
  li.append(indexBtn);
  list.append(li);
  placeButtons.push(indexBtn);
  indexBtn.onclick = () => {$("index-dialog").close(); jump(i)};
  if (!regionStops.has(s.region)) {
    regionStops.set(s.region, regionButtons.length);
    const button = document.createElement("button");
    const label = document.createElement("span");
    button.type = "button";
    button.className = "region-tick";
    button.setAttribute("aria-label", "Go to " + s.region);
    label.className = "region-label";
    label.textContent = s.region;
    button.append(label);
    button.onclick = () => jump(i);
    regionRail.append(button);
    regionButtons.push(button);
  }
}
const leading=svg("g",{},$("pins"));
svg("circle",{r:6.5,fill:"#ac5237",stroke:"#fff7db","stroke-width":2.3},leading);
function pointAt(t,leg){
  const u=1-t;
  return {x:u*u*leg.a.x+2*u*t*leg.mid.x+t*t*leg.b.x,y:u*u*leg.a.y+2*u*t*leg.mid.y+t*t*leg.b.y};
}
function onScreen(node,visible){node.style.display=visible?"":"none"}
function viewBox(){
  const box=map.getBoundingClientRect();width=box.width;height=box.height;
  map.setAttribute("viewBox","0 0 "+width+" "+height);
  schedule();
}
function scrollAmount(){return Math.max(1,$("journey").offsetHeight-document.documentElement.clientHeight)}
// The first and last entries each have a short stationary viewing interval.
function jump(i){
  const y=scrollAmount()*(i===0?0:i===stops.length-1?1:(i+.12)/(stops.length-1));
  window.scrollTo({top:y,behavior:reduced.matches?"instant":"smooth"});
}
function showStop(i){
  const s=stops[i];active=i;
  $("region").textContent=s.region;$("count").textContent="Stop "+indexText(i)+" of "+indexText(stops.length-1);
  $("place").textContent=s.title;
  const photoSpace = $("travel-photo");
  const postcard = $("postcard");
  if (s.photo) {
    const photo = new Image();
    photo.alt = s.photoAlt;
    photo.onload = () => {
      if (photo === photoSpace.firstElementChild) {
        postcard.style.setProperty("--photo-ratio", photo.naturalWidth / photo.naturalHeight);
      }
    };
    photo.src = s.photo;
    photoSpace.replaceChildren(photo);
  } else {
    photoSpace.replaceChildren();
    postcard.style.removeProperty("--photo-ratio");
  }
  $("coords").textContent=Math.abs(s.lat).toFixed(2)+"° "+(s.lat<0?"S":"N")+"  ·  "+Math.abs(s.lon).toFixed(2)+"° "+(s.lon<0?"W":"E");
  $("hint").textContent=i===stops.length-1?"Scroll back to revisit":"Scroll to travel";
  placeButtons.forEach((button, index) => {
    if (index === i) button.setAttribute("aria-current", "location");
    else button.removeAttribute("aria-current");
  });
  const currentRegion = regionStops.get(s.region);
  regionButtons.forEach((button, index) => {
    if (index === currentRegion) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
    button.classList.toggle("visited", index < currentRegion);
  });
  const chapter = document.querySelector("#travel .chapter");
  chapter.classList.remove("change-text");
  void chapter.clientWidth;
  chapter.classList.add("change-text");
}
function render(){
  request=0;if(!width||!height)return;
  const progress=limit(window.scrollY/scrollAmount())*(stops.length-1);
  const legIndex=Math.min(Math.floor(progress),trails.length-1);
  const fraction=progress-legIndex;
  let t=ease(limit((fraction-.23)/.63));
  if(reduced.matches)t=t<.5?0:1;
  const stopIndex=legIndex+(t>=.52?1:0);
  if(stopIndex!==active)showStop(stopIndex);
  const fromRegion = regionStops.get(stops[legIndex].region);
  const toRegion = regionStops.get(stops[legIndex + 1].region);
  const completed = (fromRegion + (toRegion - fromRegion) * t) / Math.max(1, regionButtons.length - 1);
  regionRail.style.setProperty("--completed", completed.toFixed(4));
  const leg=trails[legIndex], p=pointAt(t,leg), small=mobile.matches;
  const scale0=small?Math.min(width/22,height/27):Math.min(width/45,height/25);
  const overview=Math.min(scale0,(small?width*.9:width*.72)/Math.max(leg.d,1));
  const zoom=1-Math.pow(Math.abs(2*t-1),2);
  const scale=scale0*Math.pow(overview/scale0,zoom);
  const anchorX=width*(small?.43:.345), anchorY=height*(small?.365:.585);
  const x=anchorX-p.x*scale,y=anchorY-p.y*scale;
  camera.setAttribute("transform","translate("+x+" "+y+") scale("+scale+")");
  const moving=t>.015&&t<.985;
  trails.forEach((route,n)=>{
    const covered=n<legIndex?1:n===legIndex?t:0;
    onScreen(route.guide,n===legIndex && t<.995 || n===legIndex+1 && t>.995);
    onScreen(route.ink,covered>0);
    route.ink.setAttribute("stroke-dashoffset",1-covered);
  });
  let used=0;
  // Stamp alternating left and right prints at even screen intervals.
  for(let n=legIndex;n>=0 && used<footprintNodes.length;n--){
    const route=trails[n], covered=n===legIndex?t:1;
    const current=route.length*covered,spacing=15/scale;
    const finalStamp=Math.floor((current-.12/scale)/spacing);
    for(let j=finalStamp;j>=1 && used<footprintNodes.length;j--){
      const dist=j*spacing,q=route.guide.getPointAtLength(dist);
      const px=x+q.x*scale,py=y+q.y*scale;
      if(px<0||px>width||py<0||py>height)continue;
      const next=route.guide.getPointAtLength(Math.min(dist+.025,route.length));
      const angle=Math.atan2(next.y-q.y,next.x-q.x);
      const side=j%2?1.85:-1.85,stamp=footprintNodes[used++];
      onScreen(stamp,true);
      stamp.setAttribute("transform","translate("+(px-Math.sin(angle)*side)+" "+(py+Math.cos(angle)*side)+") rotate("+(angle/radians+90)+") scale(.7)");
    }
  }
  for(let j=used;j<footprintNodes.length;j++)onScreen(footprintNodes[j],false);
  textNodes.forEach(({node,x:lx,y:ly,type})=>{
    const wrappedLongitude = lx + 360 * Math.round((p.x - lx) / 360);
    const px=x+wrappedLongitude*scale,py=y+ly*scale;
    const nearPin=Math.abs(px-anchorX)<(small?68:85) && Math.abs(py-anchorY)<24;
    const show=px>-45&&px<width+40&&py>0&&py<height&&!nearPin&&(scale>10||type===1||type===3);
    onScreen(node,show);if(!show)return;
    node.setAttribute("x",px);node.setAttribute("y",py);
    node.setAttribute("font-size",type===3?(small?13:16):type===1?14:(small?9.5:11.3));
  });
  markerNodes.forEach(({group,halo,dot,tag},i)=>{
    const pos=points[i],visited=i<=legIndex||i===legIndex+1&&t>.015;
    const px=x+pos.x*scale,py=y+pos.y*scale;
    const visible=visited&&px>=-15&&px<width+15&&py>=-15&&py<height+15;
    onScreen(group,visible);if(!visible)return;
    const selected=i===active&&!moving;
    onScreen(halo,selected);onScreen(tag,selected);
    dot.setAttribute("r",selected?5.8:3.4);
    group.setAttribute("transform","translate("+px+" "+py+")");
  });
  onScreen(leading,moving);leading.setAttribute("transform","translate("+anchorX+" "+anchorY+")");
}
function schedule(){if(!request)request=requestAnimationFrame(render)}
$("open-index").onclick = () => {
  const dialog = $("index-dialog");
  if (dialog.open) dialog.close();
  else {
    const selected = Math.max(0, active);
    placeGroups.get(stops[selected].region).details.open = true;
    dialog.show();
    $("open-index").setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      const button = placeButtons[selected];
      button.focus({preventScroll:true});
      const offset = button.getBoundingClientRect().top - dialog.getBoundingClientRect().top;
      if (offset < 80 || offset > dialog.clientHeight - 80) dialog.scrollTop += offset - 80;
    });
  }
};
$("index-dialog").addEventListener("close", () => $("open-index").setAttribute("aria-expanded", "false"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("index-dialog").open) {
    $("index-dialog").close();
    $("open-index").focus({preventScroll:true});
  }
});
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",evt=>{if(evt.target===d){const r=d.getBoundingClientRect();if(evt.clientX<r.left||evt.clientX>r.right||evt.clientY<r.top||evt.clientY>r.bottom)d.close()}}));
window.addEventListener("scroll",schedule,{passive:true});new ResizeObserver(viewBox).observe(map);
reduced.addEventListener("change",schedule);viewBox();
