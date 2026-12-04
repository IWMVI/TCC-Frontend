export {SiglaEstado} from './Cliente';
export type {
  Cliente,
  ClienteRequest,
  ClienteResponse,
  Endereco,
  MedidaFemininaRequest,
  MedidaMasculinaRequest,
  MedidaFemininaResponse,
  MedidaMasculinaResponse,
} from './Cliente';
export {
  construirPayloadMedidaFeminina,
  construirPayloadMedidaMasculina,
  determinarMedidasParaSalvar,
} from './regrasMedidas';
export type {MedidasParaSalvar} from './regrasMedidas';
