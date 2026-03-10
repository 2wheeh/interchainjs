import { BaseAdapter } from './base.js';
import { ProtocolVersion } from '../types/protocol.js';

export class Tendermint34Adapter extends BaseAdapter {
  constructor() {
    super(ProtocolVersion.TENDERMINT_34);
  }
}