namespace procurement;

entity PurchaseRequisition {
  key ID        : UUID;
  title         : String;
  vendor        : String;
  amount        : Decimal;
  currency      : String default 'EUR';
  urgency       : String enum { normal; high; critical } default 'normal';
  status        : String enum { Draft; Submitted; Approved; Rejected } default 'Draft';
  createdAt     : DateTime;
  items         : Composition of many PRItem on items.pr = $self;
}

entity PRItem {
  key ID        : UUID;
  pr            : Association to PurchaseRequisition;
  name          : String;
  qty           : Integer;
  unitPrice     : Decimal;
}

entity Vendor {
  key ID        : UUID;
  name          : String;
  rating        : Decimal;
  categories    : String;
  location      : String;
  contact       : String;
  preferred     : Boolean default false;
}