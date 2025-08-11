export enum Permission {
  // Product Order
  ProductOrderRead = "app.productorder:read",
  ProductOrderCreate = "app.productorder:insert",
  ProductOrderEditSystemFields = "app.productorder_paxversion:insert",
  ProductorderEdit = "app.productorder:edit",

  // History
  HistoryView = "app.history:read",
  HistoryCloneInsert = "app.history_clone:insert",
  HistoryClonePaxVersionInsert = "app.history_clone_paxversion:insert",

  // CF/CO
  CfCoRead = "app.cfco:read",
  CfCoUpload = "app.cfco_upload:insert",
}
