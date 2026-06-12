var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_1_Nyandarua_1 = new ol.format.GeoJSON();
var features_1_Nyandarua_1 = format_1_Nyandarua_1.readFeatures(json_1_Nyandarua_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1_Nyandarua_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1_Nyandarua_1.addFeatures(features_1_Nyandarua_1);
var lyr_1_Nyandarua_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1_Nyandarua_1, 
                style: style_1_Nyandarua_1,
                popuplayertitle: '1_Nyandarua',
                interactive: true,
                title: '<img src="styles/legend/1_Nyandarua_1.png" /> 1_Nyandarua'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_1_Nyandarua_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_1_Nyandarua_1];
lyr_1_Nyandarua_1.set('fieldAliases', {'Sub_county': 'Sub_county', 'Ward': 'Ward', 'Sub_locati': 'Sub_locati', 'Farmer_s_n': 'Farmer_s_n', 'Farmer_Cat': 'Farmer_Cat', 'Farmer_s_I': 'Farmer_s_I', 'Mobile_pho': 'Mobile_pho', 'latitude': 'latitude', 'longtitude': 'longtitude', 'Hass_avoca': 'Hass_avoca', 'Oranges': 'Oranges', 'Tree_Tomat': 'Tree_Tomat', 'White_Sapo': 'White_Sapo', 'Guavas': 'Guavas', 'Syzygium': 'Syzygium', 'Passion': 'Passion', });
lyr_1_Nyandarua_1.set('fieldImages', {'Sub_county': 'TextEdit', 'Ward': 'TextEdit', 'Sub_locati': 'TextEdit', 'Farmer_s_n': 'TextEdit', 'Farmer_Cat': 'TextEdit', 'Farmer_s_I': 'TextEdit', 'Mobile_pho': 'TextEdit', 'latitude': 'TextEdit', 'longtitude': 'TextEdit', 'Hass_avoca': 'TextEdit', 'Oranges': 'TextEdit', 'Tree_Tomat': 'TextEdit', 'White_Sapo': 'TextEdit', 'Guavas': 'TextEdit', 'Syzygium': 'TextEdit', 'Passion': 'TextEdit', });
lyr_1_Nyandarua_1.set('fieldLabels', {'Sub_county': 'header label - always visible', 'Ward': 'header label - always visible', 'Sub_locati': 'header label - always visible', 'Farmer_s_n': 'header label - always visible', 'Farmer_Cat': 'header label - always visible', 'Farmer_s_I': 'header label - always visible', 'Mobile_pho': 'header label - always visible', 'latitude': 'no label', 'longtitude': 'no label', 'Hass_avoca': 'header label - always visible', 'Oranges': 'header label - always visible', 'Tree_Tomat': 'header label - always visible', 'White_Sapo': 'header label - always visible', 'Guavas': 'header label - always visible', 'Syzygium': 'header label - always visible', 'Passion': 'header label - always visible', });
lyr_1_Nyandarua_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});