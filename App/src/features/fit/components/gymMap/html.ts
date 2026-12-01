import type { GymPoint, LatLng } from '../../gymSearch';

// Mapa Leaflet + OpenStreetMap (sense clau). El mateix HTML va dins d'un WebView
// (Android/iOS) i d'un iframe (web). L'agulla és FIXA al centre: es mou el mapa,
// no l'agulla (més fàcil amb el dit). Les icones taronja = gimnasos ja registrats.
//
// Missatges cap a l'app:  {t:'ready'} · {t:'center', lat, lng, zoom} · {t:'pick', id}
// Ordres cap al mapa:     {t:'fly', lat, lng, zoom} · {t:'gyms', list}

export type MapMsg =
  | { t: 'ready' }
  | { t: 'center'; lat: number; lng: number; zoom: number }
  | { t: 'pick'; id: string };

export type MapCmd =
  | { t: 'fly'; lat: number; lng: number; zoom: number }
  | { t: 'gyms'; list: GymPoint[] };

const json = (v: unknown) => JSON.stringify(v).replace(/</g, '\\u003c');

export function mapHtml(center: LatLng, zoom: number, gyms: GymPoint[], orange: string, bg: string): string {
  return `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<style>
  html,body,#m{margin:0;height:100%;background:${bg}}
  .leaflet-tile-pane{filter:invert(1) hue-rotate(180deg) brightness(.9) contrast(.9) saturate(.6)}
  .leaflet-control-attribution{background:rgba(2,11,24,.7)!important;color:#93B9CE!important;font-size:9px}
  .leaflet-control-attribution a{color:#93B9CE!important}
  .pin{position:absolute;left:50%;top:50%;z-index:500;pointer-events:none;transform:translate(-50%,-100%)}
  .dot{width:6px;height:6px;border-radius:3px;background:${orange};position:absolute;left:50%;top:50%;
       transform:translate(-50%,-50%);z-index:499;pointer-events:none;box-shadow:0 0 0 2px rgba(0,0,0,.5)}
  .g{width:28px;height:28px;border-radius:14px;background:${orange};border:2px solid #fff;
     display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(0,0,0,.6)}
  .lbl{background:rgba(2,11,24,.9);color:#CAF0F8;border:1px solid ${orange};border-radius:6px;
       font:600 12px system-ui,sans-serif;padding:2px 6px;box-shadow:none}
  .lbl:before{display:none}
</style></head><body>
<div id="m"></div>
<svg class="pin" width="34" height="44" viewBox="0 0 34 44"><path d="M17 43C17 43 32 27 32 16A15 15 0 0 0 2 16C2 27 17 43 17 43Z"
  fill="#fff" stroke="rgba(0,0,0,.5)" stroke-width="1.5"/><circle cx="17" cy="16" r="6" fill="${orange}"/></svg>
<div class="dot"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
  function send(m){var s=JSON.stringify(m);
    if(window.ReactNativeWebView){window.ReactNativeWebView.postMessage(s)}
    else{parent.postMessage({__oponexMap:s},'*')}}
  var map=L.map('m',{zoomControl:false,attributionControl:true}).setView([${center.lat},${center.lng}],${zoom});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,
    attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  map.attributionControl.setPrefix(false);
  var layer=L.layerGroup().addTo(map);
  var icon=L.divIcon({className:'',iconSize:[28,28],iconAnchor:[14,14],
    html:'<div class="g"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/></svg></div>'});
  function setGyms(list){layer.clearLayers();
    list.forEach(function(g){if(g.lat==null||g.lng==null)return;
      L.marker([g.lat,g.lng],{icon:icon,keyboard:false,autoPanOnFocus:false}).addTo(layer)
        .bindTooltip(g.name,{direction:'top',offset:[0,-14],className:'lbl'})
        .on('click',function(){send({t:'pick',id:g.id})});});}
  setGyms(${json(gyms)});
  map.on('moveend',function(){var c=map.getCenter();send({t:'center',lat:c.lat,lng:c.lng,zoom:map.getZoom()})});
  window.__cmd=function(c){
    if(c.t==='fly'){map.setView([c.lat,c.lng],c.zoom,{animate:true})}
    else if(c.t==='gyms'){setGyms(c.list)}};
  window.addEventListener('message',function(e){if(e.data&&e.data.__oponexCmd){window.__cmd(e.data.__oponexCmd)}});
  send({t:'ready'});
</script></body></html>`;
}
