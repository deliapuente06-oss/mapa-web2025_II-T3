var wms_layers = [];

var format_Departamento_0 = new ol.format.GeoJSON();
var features_Departamento_0 = format_Departamento_0.readFeatures(json_Departamento_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_0.addFeatures(features_Departamento_0);
var lyr_Departamento_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_0, 
                style: style_Departamento_0,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_0.png" /> Departamento'
            });
var format_provincia_cusco_1 = new ol.format.GeoJSON();
var features_provincia_cusco_1 = format_provincia_cusco_1.readFeatures(json_provincia_cusco_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_provincia_cusco_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_cusco_1.addFeatures(features_provincia_cusco_1);
var lyr_provincia_cusco_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_cusco_1, 
                style: style_provincia_cusco_1,
                popuplayertitle: 'provincia_cusco',
                interactive: true,
                title: '<img src="styles/legend/provincia_cusco_1.png" /> provincia_cusco'
            });
var format_rios_quebradas_2 = new ol.format.GeoJSON();
var features_rios_quebradas_2 = format_rios_quebradas_2.readFeatures(json_rios_quebradas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_2.addFeatures(features_rios_quebradas_2);
var lyr_rios_quebradas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_2, 
                style: style_rios_quebradas_2,
                popuplayertitle: 'rios_quebradas',
                interactive: true,
                title: '<img src="styles/legend/rios_quebradas_2.png" /> rios_quebradas'
            });
var format_rvv_eje_3 = new ol.format.GeoJSON();
var features_rvv_eje_3 = format_rvv_eje_3.readFeatures(json_rvv_eje_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rvv_eje_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rvv_eje_3.addFeatures(features_rvv_eje_3);
var lyr_rvv_eje_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rvv_eje_3, 
                style: style_rvv_eje_3,
                popuplayertitle: 'rvv_eje',
                interactive: true,
                title: '<img src="styles/legend/rvv_eje_3.png" /> rvv_eje'
            });
var format_listado_iiee_4 = new ol.format.GeoJSON();
var features_listado_iiee_4 = format_listado_iiee_4.readFeatures(json_listado_iiee_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iiee_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iiee_4.addFeatures(features_listado_iiee_4);
var lyr_listado_iiee_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iiee_4, 
                style: style_listado_iiee_4,
                popuplayertitle: 'listado_iiee',
                interactive: true,
                title: 'listado_iiee'
            });

lyr_Departamento_0.setVisible(true);lyr_provincia_cusco_1.setVisible(true);lyr_rios_quebradas_2.setVisible(true);lyr_rvv_eje_3.setVisible(true);lyr_listado_iiee_4.setVisible(true);
var layersList = [lyr_Departamento_0,lyr_provincia_cusco_1,lyr_rios_quebradas_2,lyr_rvv_eje_3,lyr_listado_iiee_4];
lyr_Departamento_0.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_provincia_cusco_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'Nombre de provincia', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'Video': 'video informativo', 'web': 'informacion de departamento', 'imagen': 'ubicacion de las provincias', });
lyr_rios_quebradas_2.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_rvv_eje_3.set('fieldAliases', {'fid': 'fid', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', });
lyr_listado_iiee_4.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Departamento_0.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_provincia_cusco_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'Hidden', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'Hidden', 'Video': 'TextEdit', 'web': 'TextEdit', 'imagen': 'TextEdit', });
lyr_rios_quebradas_2.set('fieldImages', {'fid': '', 'Rasgo_Prin': '', 'Rasgo_Secu': '', 'Nombre': '', 'Longitud': '', });
lyr_rvv_eje_3.set('fieldImages', {'fid': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', });
lyr_listado_iiee_4.set('fieldImages', {'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_Departamento_0.set('fieldLabels', {'NOMBDEP': 'inline label - always visible', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_provincia_cusco_1.set('fieldLabels', {'fid': 'no label', 'NOMBPROV': 'no label', 'Video': 'inline label - always visible', 'web': 'inline label - always visible', 'imagen': 'inline label - always visible', });
lyr_rios_quebradas_2.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'inline label - always visible', 'Longitud': 'no label', });
lyr_rvv_eje_3.set('fieldLabels', {'fid': 'no label', 'COD_DS11': 'inline label - always visible', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', });
lyr_listado_iiee_4.set('fieldLabels', {'Código Modular': 'no label', 'Anexo': 'inline label - always visible', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_listado_iiee_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});