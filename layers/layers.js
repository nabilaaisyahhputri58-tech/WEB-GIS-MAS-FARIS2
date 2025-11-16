ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:23836").setExtent([36281.428428, 746310.312244, 57108.980897, 759867.270940]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_TEKS_NAMA_KECAMATAN_1 = new ol.format.GeoJSON();
var features_TEKS_NAMA_KECAMATAN_1 = format_TEKS_NAMA_KECAMATAN_1.readFeatures(json_TEKS_NAMA_KECAMATAN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_TEKS_NAMA_KECAMATAN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TEKS_NAMA_KECAMATAN_1.addFeatures(features_TEKS_NAMA_KECAMATAN_1);
cluster_TEKS_NAMA_KECAMATAN_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_TEKS_NAMA_KECAMATAN_1
});
var lyr_TEKS_NAMA_KECAMATAN_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_TEKS_NAMA_KECAMATAN_1, 
                style: style_TEKS_NAMA_KECAMATAN_1,
                popuplayertitle: 'TEKS_NAMA_KECAMATAN',
                interactive: true,
    title: 'TEKS_NAMA_KECAMATAN<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_0.png" /> Batangan<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_1.png" /> Cluwak<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_2.png" /> Dukuhseti<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_3.png" /> Gabus<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_4.png" /> Gembong<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_5.png" /> Gunungwungkal<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_6.png" /> Jaken<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_7.png" /> Jakenan<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_8.png" /> Juwana<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_9.png" /> Kayen<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_10.png" /> Margorejo<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_11.png" /> Margoyoso<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_12.png" /> Pati<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_13.png" /> Pucakwangi<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_14.png" /> Sukolilo<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_15.png" /> Tambakromo<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_16.png" /> Tayu<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_17.png" /> Tlogowungu<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_18.png" /> Trangkil<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_19.png" /> Wedarijaksa<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_20.png" /> Winong<br />\
    <img src="styles/legend/TEKS_NAMA_KECAMATAN_1_21.png" /> <br />' });
var format_batas_kecamatan_2 = new ol.format.GeoJSON();
var features_batas_kecamatan_2 = format_batas_kecamatan_2.readFeatures(json_batas_kecamatan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_batas_kecamatan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batas_kecamatan_2.addFeatures(features_batas_kecamatan_2);
var lyr_batas_kecamatan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batas_kecamatan_2, 
                style: style_batas_kecamatan_2,
                popuplayertitle: 'batas_kecamatan',
                interactive: true,
                title: '<img src="styles/legend/batas_kecamatan_2.png" /> batas_kecamatan'
            });

        var lyr_GoogleSatellite_3 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LSD_Attribute_Pati_4 = new ol.format.GeoJSON();
var features_LSD_Attribute_Pati_4 = format_LSD_Attribute_Pati_4.readFeatures(json_LSD_Attribute_Pati_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_LSD_Attribute_Pati_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LSD_Attribute_Pati_4.addFeatures(features_LSD_Attribute_Pati_4);
var lyr_LSD_Attribute_Pati_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LSD_Attribute_Pati_4, 
                style: style_LSD_Attribute_Pati_4,
                popuplayertitle: 'LSD_Attribute_Pati',
                interactive: true,
                title: '<img src="styles/legend/LSD_Attribute_Pati_4.png" /> LSD_Attribute_Pati'
            });
var format_PEMUKIMAN_AR_25K_5 = new ol.format.GeoJSON();
var features_PEMUKIMAN_AR_25K_5 = format_PEMUKIMAN_AR_25K_5.readFeatures(json_PEMUKIMAN_AR_25K_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_PEMUKIMAN_AR_25K_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PEMUKIMAN_AR_25K_5.addFeatures(features_PEMUKIMAN_AR_25K_5);
var lyr_PEMUKIMAN_AR_25K_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PEMUKIMAN_AR_25K_5, 
                style: style_PEMUKIMAN_AR_25K_5,
                popuplayertitle: 'PEMUKIMAN_AR_25K',
                interactive: true,
                title: '<img src="styles/legend/PEMUKIMAN_AR_25K_5.png" /> PEMUKIMAN_AR_25K'
            });
var format_SUNGAI_AR_25K_6 = new ol.format.GeoJSON();
var features_SUNGAI_AR_25K_6 = format_SUNGAI_AR_25K_6.readFeatures(json_SUNGAI_AR_25K_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_SUNGAI_AR_25K_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SUNGAI_AR_25K_6.addFeatures(features_SUNGAI_AR_25K_6);
var lyr_SUNGAI_AR_25K_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SUNGAI_AR_25K_6, 
                style: style_SUNGAI_AR_25K_6,
                popuplayertitle: 'SUNGAI_AR_25K',
                interactive: true,
                title: '<img src="styles/legend/SUNGAI_AR_25K_6.png" /> SUNGAI_AR_25K'
            });
var format_WADUK_AR_25K_7 = new ol.format.GeoJSON();
var features_WADUK_AR_25K_7 = format_WADUK_AR_25K_7.readFeatures(json_WADUK_AR_25K_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_WADUK_AR_25K_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WADUK_AR_25K_7.addFeatures(features_WADUK_AR_25K_7);
var lyr_WADUK_AR_25K_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WADUK_AR_25K_7, 
                style: style_WADUK_AR_25K_7,
                popuplayertitle: 'WADUK_AR_25K',
                interactive: true,
                title: '<img src="styles/legend/WADUK_AR_25K_7.png" /> WADUK_AR_25K'
            });
var format_AGRIKEBUN_AR_25K_8 = new ol.format.GeoJSON();
var features_AGRIKEBUN_AR_25K_8 = format_AGRIKEBUN_AR_25K_8.readFeatures(json_AGRIKEBUN_AR_25K_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_AGRIKEBUN_AR_25K_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AGRIKEBUN_AR_25K_8.addFeatures(features_AGRIKEBUN_AR_25K_8);
var lyr_AGRIKEBUN_AR_25K_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AGRIKEBUN_AR_25K_8, 
                style: style_AGRIKEBUN_AR_25K_8,
                popuplayertitle: 'AGRIKEBUN_AR_25K',
                interactive: true,
                title: '<img src="styles/legend/AGRIKEBUN_AR_25K_8.png" /> AGRIKEBUN_AR_25K'
            });
var format_DANAU_AR_25K_9 = new ol.format.GeoJSON();
var features_DANAU_AR_25K_9 = format_DANAU_AR_25K_9.readFeatures(json_DANAU_AR_25K_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_DANAU_AR_25K_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DANAU_AR_25K_9.addFeatures(features_DANAU_AR_25K_9);
var lyr_DANAU_AR_25K_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DANAU_AR_25K_9, 
                style: style_DANAU_AR_25K_9,
                popuplayertitle: 'DANAU_AR_25K',
                interactive: true,
                title: '<img src="styles/legend/DANAU_AR_25K_9.png" /> DANAU_AR_25K'
            });
var format_bataskecamatan_10 = new ol.format.GeoJSON();
var features_bataskecamatan_10 = format_bataskecamatan_10.readFeatures(json_bataskecamatan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:23836'});
var jsonSource_bataskecamatan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bataskecamatan_10.addFeatures(features_bataskecamatan_10);
var lyr_bataskecamatan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bataskecamatan_10, 
                style: style_bataskecamatan_10,
                popuplayertitle: 'batas kecamatan',
                interactive: true,
                title: '<img src="styles/legend/bataskecamatan_10.png" /> batas kecamatan'
            });

lyr_OSMStandard_0.setVisible(true);lyr_TEKS_NAMA_KECAMATAN_1.setVisible(true);lyr_batas_kecamatan_2.setVisible(true);lyr_GoogleSatellite_3.setVisible(true);lyr_LSD_Attribute_Pati_4.setVisible(true);lyr_PEMUKIMAN_AR_25K_5.setVisible(true);lyr_SUNGAI_AR_25K_6.setVisible(true);lyr_WADUK_AR_25K_7.setVisible(true);lyr_AGRIKEBUN_AR_25K_8.setVisible(true);lyr_DANAU_AR_25K_9.setVisible(true);lyr_bataskecamatan_10.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_TEKS_NAMA_KECAMATAN_1,lyr_batas_kecamatan_2,lyr_GoogleSatellite_3,lyr_LSD_Attribute_Pati_4,lyr_PEMUKIMAN_AR_25K_5,lyr_SUNGAI_AR_25K_6,lyr_WADUK_AR_25K_7,lyr_AGRIKEBUN_AR_25K_8,lyr_DANAU_AR_25K_9,lyr_bataskecamatan_10];
lyr_TEKS_NAMA_KECAMATAN_1.set('fieldAliases', {'TEXTSTRING': 'TEXTSTRING', 'TEXT_SIZE': 'TEXT_SIZE', 'TEXT_ANGLE': 'TEXT_ANGLE', });
lyr_batas_kecamatan_2.set('fieldAliases', {'Id': 'Id', });
lyr_LSD_Attribute_Pati_4.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'HUTAN': 'HUTAN', 'LSD': 'LSD', 'LUAS': 'LUAS', 'KABUPATEN': 'KABUPATEN', 'PROVINSI': 'PROVINSI', 'Shape_Leng': 'Shape_Leng', 'CETAKSWH': 'CETAKSWH', 'METADATA': 'METADATA', 'x': 'x', 'y': 'y', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_PEMUKIMAN_AR_25K_5.set('fieldAliases', {});
lyr_SUNGAI_AR_25K_6.set('fieldAliases', {});
lyr_WADUK_AR_25K_7.set('fieldAliases', {});
lyr_AGRIKEBUN_AR_25K_8.set('fieldAliases', {});
lyr_DANAU_AR_25K_9.set('fieldAliases', {});
lyr_bataskecamatan_10.set('fieldAliases', {});
lyr_TEKS_NAMA_KECAMATAN_1.set('fieldImages', {'TEXTSTRING': 'TextEdit', 'TEXT_SIZE': 'TextEdit', 'TEXT_ANGLE': 'TextEdit', });
lyr_batas_kecamatan_2.set('fieldImages', {'Id': 'Range', });
lyr_LSD_Attribute_Pati_4.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'HUTAN': 'TextEdit', 'LSD': 'TextEdit', 'LUAS': 'TextEdit', 'KABUPATEN': 'TextEdit', 'PROVINSI': 'TextEdit', 'Shape_Leng': 'TextEdit', 'CETAKSWH': 'TextEdit', 'METADATA': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_PEMUKIMAN_AR_25K_5.set('fieldImages', {});
lyr_SUNGAI_AR_25K_6.set('fieldImages', {});
lyr_WADUK_AR_25K_7.set('fieldImages', {});
lyr_AGRIKEBUN_AR_25K_8.set('fieldImages', {});
lyr_DANAU_AR_25K_9.set('fieldImages', {});
lyr_bataskecamatan_10.set('fieldImages', {});
lyr_TEKS_NAMA_KECAMATAN_1.set('fieldLabels', {'TEXTSTRING': 'inline label - always visible', 'TEXT_SIZE': 'inline label - always visible', 'TEXT_ANGLE': 'no label', });
lyr_batas_kecamatan_2.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_LSD_Attribute_Pati_4.set('fieldLabels', {'OBJECTID_1': 'inline label - always visible', 'OBJECTID': 'inline label - always visible', 'HUTAN': 'inline label - always visible', 'LSD': 'inline label - always visible', 'LUAS': 'inline label - always visible', 'KABUPATEN': 'inline label - always visible', 'PROVINSI': 'inline label - always visible', 'Shape_Leng': 'inline label - visible with data', 'CETAKSWH': 'inline label - visible with data', 'METADATA': 'inline label - visible with data', 'x': 'inline label - visible with data', 'y': 'inline label - visible with data', 'Shape_Le_1': 'inline label - visible with data', 'Shape_Area': 'inline label - visible with data', });
lyr_PEMUKIMAN_AR_25K_5.set('fieldLabels', {});
lyr_SUNGAI_AR_25K_6.set('fieldLabels', {});
lyr_WADUK_AR_25K_7.set('fieldLabels', {});
lyr_AGRIKEBUN_AR_25K_8.set('fieldLabels', {});
lyr_DANAU_AR_25K_9.set('fieldLabels', {});
lyr_bataskecamatan_10.set('fieldLabels', {});
lyr_bataskecamatan_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});