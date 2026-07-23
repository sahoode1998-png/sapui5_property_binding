sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function(Controller,MessageToast,JSONModel) {
    "use strict";

    return Controller.extend("sapui5propertybinding.controller.View1", {
        onInit() {
            var jData={
                name:"Debasis",
                age:27,
                gender:"Male"
            }
           var oData={
                name:"Santosh",
                age:26,
                gender:"Male"
            }
            var jModel=new JSONModel();
            jModel.setData(jData);
            this.getView().setModel(jModel,"aModel");
            var oModel=new JSONModel();
            oModel.setData(oData);
            this.getView().setModel(oModel,"bModel");
        }
    });
});