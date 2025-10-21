var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'พื้นที่แห้งแล้ง',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> พื้นที่แห้งแล้ง'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'fid': 'fid', 'ปี': 'ปี', 'รหั�': 'รหั�', 'บ้า�': 'บ้า�', 'หมู�': 'หมู�', 'ตำบ�': 'ตำบ�', 'อำเ�': 'อำเ�', 'รห��_1': 'รห��_1', 'Lat': 'Lat', 'Long': 'Long', 'ราย�': 'ราย�', 'ค่า�': 'ค่า�', 'หน่�': 'หน่�', 'ที่�': 'ที่�', });
lyr__1.set('fieldImages', {'fid': 'TextEdit', 'ปี': 'TextEdit', 'รหั�': 'TextEdit', 'บ้า�': 'TextEdit', 'หมู�': 'TextEdit', 'ตำบ�': 'TextEdit', 'อำเ�': 'TextEdit', 'รห��_1': 'TextEdit', 'Lat': 'TextEdit', 'Long': 'TextEdit', 'ราย�': 'TextEdit', 'ค่า�': 'TextEdit', 'หน่�': 'TextEdit', 'ที่�': 'TextEdit', });
lyr__1.set('fieldLabels', {'fid': 'no label', 'ปี': 'no label', 'รหั�': 'no label', 'บ้า�': 'no label', 'หมู�': 'no label', 'ตำบ�': 'no label', 'อำเ�': 'no label', 'รห��_1': 'no label', 'Lat': 'no label', 'Long': 'no label', 'ราย�': 'no label', 'ค่า�': 'no label', 'หน่�': 'no label', 'ที่�': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});