using procurement from '../db/schema';

service ProcurementService {
  entity PurchaseRequisitions as projection on procurement.PurchaseRequisition;
  entity Vendors              as projection on procurement.Vendor;
}