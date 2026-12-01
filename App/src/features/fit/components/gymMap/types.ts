import type { GymPoint, LatLng } from '../../gymSearch';
import type { MapCmd, MapMsg } from './html';

export type GymMapProps = {
  center: LatLng;            // només l'inicial: després, ordres `fly`
  zoom: number;
  gyms: GymPoint[];
  onMessage: (m: MapMsg) => void;
};

export type GymMapHandle = { send: (cmd: MapCmd) => void };
