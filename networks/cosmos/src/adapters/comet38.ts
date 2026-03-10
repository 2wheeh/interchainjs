import { BaseAdapter } from './base.js';
import { ProtocolVersion } from '../types/protocol.js';

export class Comet38Adapter extends BaseAdapter {
  constructor() {
    super(ProtocolVersion.COMET_38);
  }
}