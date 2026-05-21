var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_KelurahanPeneleh_1 = new ol.format.GeoJSON();
var features_KelurahanPeneleh_1 = format_KelurahanPeneleh_1.readFeatures(json_KelurahanPeneleh_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KelurahanPeneleh_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KelurahanPeneleh_1.addFeatures(features_KelurahanPeneleh_1);
var lyr_KelurahanPeneleh_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KelurahanPeneleh_1, 
                style: style_KelurahanPeneleh_1,
                popuplayertitle: 'Kelurahan Peneleh',
                interactive: false,
                title: '<img src="styles/legend/KelurahanPeneleh_1.png" /> Kelurahan Peneleh'
            });
var format_Peneleh_2 = new ol.format.GeoJSON();
var features_Peneleh_2 = format_Peneleh_2.readFeatures(json_Peneleh_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peneleh_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peneleh_2.addFeatures(features_Peneleh_2);
var lyr_Peneleh_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peneleh_2, 
                style: style_Peneleh_2,
                popuplayertitle: 'Peneleh',
                interactive: true,
                title: '<img src="styles/legend/Peneleh_2.png" /> Peneleh'
            });
var format_Kelurahan_Genteng_3 = new ol.format.GeoJSON();
var features_Kelurahan_Genteng_3 = format_Kelurahan_Genteng_3.readFeatures(json_Kelurahan_Genteng_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelurahan_Genteng_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelurahan_Genteng_3.addFeatures(features_Kelurahan_Genteng_3);
var lyr_Kelurahan_Genteng_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelurahan_Genteng_3, 
                style: style_Kelurahan_Genteng_3,
                popuplayertitle: 'Kelurahan_Genteng ',
                interactive: false,
                title: '<img src="styles/legend/Kelurahan_Genteng_3.png" /> Kelurahan_Genteng '
            });
var format_Genteng_4 = new ol.format.GeoJSON();
var features_Genteng_4 = format_Genteng_4.readFeatures(json_Genteng_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Genteng_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Genteng_4.addFeatures(features_Genteng_4);
var lyr_Genteng_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Genteng_4, 
                style: style_Genteng_4,
                popuplayertitle: 'Genteng',
                interactive: false,
                title: '<img src="styles/legend/Genteng_4.png" /> Genteng'
            });
var format_Kelurahan_Kapasari_5 = new ol.format.GeoJSON();
var features_Kelurahan_Kapasari_5 = format_Kelurahan_Kapasari_5.readFeatures(json_Kelurahan_Kapasari_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelurahan_Kapasari_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelurahan_Kapasari_5.addFeatures(features_Kelurahan_Kapasari_5);
var lyr_Kelurahan_Kapasari_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelurahan_Kapasari_5, 
                style: style_Kelurahan_Kapasari_5,
                popuplayertitle: 'Kelurahan_Kapasari ',
                interactive: false,
                title: '<img src="styles/legend/Kelurahan_Kapasari_5.png" /> Kelurahan_Kapasari '
            });
var format_Kelurahan_Embong_Kaliasin_6 = new ol.format.GeoJSON();
var features_Kelurahan_Embong_Kaliasin_6 = format_Kelurahan_Embong_Kaliasin_6.readFeatures(json_Kelurahan_Embong_Kaliasin_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelurahan_Embong_Kaliasin_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelurahan_Embong_Kaliasin_6.addFeatures(features_Kelurahan_Embong_Kaliasin_6);
var lyr_Kelurahan_Embong_Kaliasin_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelurahan_Embong_Kaliasin_6, 
                style: style_Kelurahan_Embong_Kaliasin_6,
                popuplayertitle: 'Kelurahan_Embong_Kaliasin',
                interactive: false,
                title: '<img src="styles/legend/Kelurahan_Embong_Kaliasin_6.png" /> Kelurahan_Embong_Kaliasin'
            });
var format_EmbongKaliasin_7 = new ol.format.GeoJSON();
var features_EmbongKaliasin_7 = format_EmbongKaliasin_7.readFeatures(json_EmbongKaliasin_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EmbongKaliasin_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EmbongKaliasin_7.addFeatures(features_EmbongKaliasin_7);
var lyr_EmbongKaliasin_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EmbongKaliasin_7, 
                style: style_EmbongKaliasin_7,
                popuplayertitle: 'Embong Kaliasin ',
                interactive: false,
                title: '<img src="styles/legend/EmbongKaliasin_7.png" /> Embong Kaliasin '
            });
var format_Kelurahan_Ketabang_8 = new ol.format.GeoJSON();
var features_Kelurahan_Ketabang_8 = format_Kelurahan_Ketabang_8.readFeatures(json_Kelurahan_Ketabang_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelurahan_Ketabang_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelurahan_Ketabang_8.addFeatures(features_Kelurahan_Ketabang_8);
var lyr_Kelurahan_Ketabang_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelurahan_Ketabang_8, 
                style: style_Kelurahan_Ketabang_8,
                popuplayertitle: 'Kelurahan_Ketabang',
                interactive: false,
                title: '<img src="styles/legend/Kelurahan_Ketabang_8.png" /> Kelurahan_Ketabang'
            });
var format_Ketabang_9 = new ol.format.GeoJSON();
var features_Ketabang_9 = format_Ketabang_9.readFeatures(json_Ketabang_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ketabang_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ketabang_9.addFeatures(features_Ketabang_9);
var lyr_Ketabang_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ketabang_9, 
                style: style_Ketabang_9,
                popuplayertitle: 'Ketabang',
                interactive: false,
                title: '<img src="styles/legend/Ketabang_9.png" /> Ketabang'
            });
var format_Jalan_10 = new ol.format.GeoJSON();
var features_Jalan_10 = format_Jalan_10.readFeatures(json_Jalan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_10.addFeatures(features_Jalan_10);
var lyr_Jalan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_10, 
                style: style_Jalan_10,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_10.png" /> Jalan'
            });
var format_Halte_11 = new ol.format.GeoJSON();
var features_Halte_11 = format_Halte_11.readFeatures(json_Halte_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Halte_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Halte_11.addFeatures(features_Halte_11);
var lyr_Halte_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Halte_11, 
                style: style_Halte_11,
                popuplayertitle: 'Halte',
                interactive: true,
                title: '<img src="styles/legend/Halte_11.png" /> Halte'
            });

lyr_Positronretina_0.setVisible(true);lyr_KelurahanPeneleh_1.setVisible(true);lyr_Peneleh_2.setVisible(true);lyr_Kelurahan_Genteng_3.setVisible(true);lyr_Genteng_4.setVisible(true);lyr_Kelurahan_Kapasari_5.setVisible(true);lyr_Kelurahan_Embong_Kaliasin_6.setVisible(true);lyr_EmbongKaliasin_7.setVisible(true);lyr_Kelurahan_Ketabang_8.setVisible(true);lyr_Ketabang_9.setVisible(true);lyr_Jalan_10.setVisible(true);lyr_Halte_11.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_KelurahanPeneleh_1,lyr_Peneleh_2,lyr_Kelurahan_Genteng_3,lyr_Genteng_4,lyr_Kelurahan_Kapasari_5,lyr_Kelurahan_Embong_Kaliasin_6,lyr_EmbongKaliasin_7,lyr_Kelurahan_Ketabang_8,lyr_Ketabang_9,lyr_Jalan_10,lyr_Halte_11];
lyr_KelurahanPeneleh_1.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', });
lyr_Peneleh_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', 'Luas ': 'Luas ', 'Persentase': 'Persentase', 'Tidak Terjangkau': 'Tidak Terjangkau', });
lyr_Kelurahan_Genteng_3.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', });
lyr_Genteng_4.set('fieldAliases', {'fid': 'fid', 'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', 'Luas ': 'Luas ', 'Persentase': 'Persentase', 'Tidak Terjangkau ': 'Tidak Terjangkau ', });
lyr_Kelurahan_Kapasari_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', });
lyr_Kelurahan_Embong_Kaliasin_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', });
lyr_EmbongKaliasin_7.set('fieldAliases', {'fid': 'fid', 'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', 'Persentase': 'Persentase', 'Tidak Terjangkau ': 'Tidak Terjangkau ', });
lyr_Kelurahan_Ketabang_8.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', });
lyr_Ketabang_9.set('fieldAliases', {'fid': 'fid', 'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name': 'Name', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', 'full_id': 'full_id', 'Kelurahan': 'Kelurahan', 'Luas ': 'Luas ', 'Persentase': 'Persentase', 'Tidak Terjangkau': 'Tidak Terjangkau', });
lyr_Jalan_10.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', 'ObjectID': 'ObjectID', 'FacilityID': 'FacilityID', 'Name_2': 'Name_2', 'FromBreak': 'FromBreak', 'ToBreak': 'ToBreak', });
lyr_Halte_11.set('fieldAliases', {'fid': 'fid', 'Nama Halte': 'Nama Halte', 'Rute': 'Rute', 'Destinasi': 'Destinasi', });
lyr_KelurahanPeneleh_1.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', });
lyr_Peneleh_2.set('fieldImages', {'fid': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'ObjectID': '', 'FacilityID': '', 'Name': '', 'FromBreak': '', 'ToBreak': '', 'Luas ': '', 'Persentase': '', 'Tidak Terjangkau': '', });
lyr_Kelurahan_Genteng_3.set('fieldImages', {'fid': '', 'full_id': '', 'Kelurahan': '', });
lyr_Genteng_4.set('fieldImages', {'fid': 'TextEdit', 'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', 'full_id': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas ': 'TextEdit', 'Persentase': 'TextEdit', 'Tidak Terjangkau ': 'TextEdit', });
lyr_Kelurahan_Kapasari_5.set('fieldImages', {'fid': '', 'full_id': '', 'Kelurahan': '', });
lyr_Kelurahan_Embong_Kaliasin_6.set('fieldImages', {'fid': '', 'full_id': '', 'Kelurahan': '', });
lyr_EmbongKaliasin_7.set('fieldImages', {'fid': 'TextEdit', 'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', 'full_id': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas': 'TextEdit', 'Persentase': 'TextEdit', 'Tidak Terjangkau ': 'TextEdit', });
lyr_Kelurahan_Ketabang_8.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'Kelurahan': 'TextEdit', });
lyr_Ketabang_9.set('fieldImages', {'fid': 'TextEdit', 'ObjectID': 'TextEdit', 'FacilityID': 'TextEdit', 'Name': 'TextEdit', 'FromBreak': 'TextEdit', 'ToBreak': 'TextEdit', 'full_id': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas ': 'TextEdit', 'Persentase': 'TextEdit', 'Tidak Terjangkau': 'TextEdit', });
lyr_Jalan_10.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', 'ObjectID': '', 'FacilityID': '', 'Name_2': '', 'FromBreak': '', 'ToBreak': '', });
lyr_Halte_11.set('fieldImages', {'fid': 'TextEdit', 'Nama Halte': 'TextEdit', 'Rute': 'TextEdit', 'Destinasi': 'TextEdit', });
lyr_KelurahanPeneleh_1.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', });
lyr_Peneleh_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', 'Luas ': 'no label', 'Persentase': 'no label', 'Tidak Terjangkau': 'no label', });
lyr_Kelurahan_Genteng_3.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', });
lyr_Genteng_4.set('fieldLabels', {'fid': 'no label', 'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', 'Luas ': 'no label', 'Persentase': 'no label', 'Tidak Terjangkau ': 'no label', });
lyr_Kelurahan_Kapasari_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', });
lyr_Kelurahan_Embong_Kaliasin_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', });
lyr_EmbongKaliasin_7.set('fieldLabels', {'fid': 'no label', 'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', 'Luas': 'no label', 'Persentase': 'no label', 'Tidak Terjangkau ': 'no label', });
lyr_Kelurahan_Ketabang_8.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', });
lyr_Ketabang_9.set('fieldLabels', {'fid': 'no label', 'ObjectID': 'no label', 'FacilityID': 'no label', 'Name': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', 'full_id': 'no label', 'Kelurahan': 'no label', 'Luas ': 'no label', 'Persentase': 'no label', 'Tidak Terjangkau': 'no label', });
lyr_Jalan_10.set('fieldLabels', {'fid': 'hidden field', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', 'ObjectID': 'no label', 'FacilityID': 'no label', 'Name_2': 'no label', 'FromBreak': 'no label', 'ToBreak': 'no label', });
lyr_Halte_11.set('fieldLabels', {'fid': 'hidden field', 'Nama Halte': 'inline label - always visible', 'Rute': 'inline label - always visible', 'Destinasi': 'inline label - always visible', });
lyr_Halte_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});