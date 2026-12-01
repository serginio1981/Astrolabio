/* ── Ciudades: nombre|país|lat|lon|zona[|región[|1 = clave antigua sin región]] ─────────────────────────────── */
const CITY_DATA = `Madrid|España|40.4168|-3.7038|Europe/Madrid
Barcelona|España|41.3874|2.1686|Europe/Madrid
Valencia|España|39.4699|-0.3763|Europe/Madrid
Sevilla|España|37.3891|-5.9845|Europe/Madrid
Zaragoza|España|41.6488|-0.8891|Europe/Madrid
Málaga|España|36.7213|-4.4214|Europe/Madrid
Murcia|España|37.9922|-1.1307|Europe/Madrid
Palma|España|39.5696|2.6502|Europe/Madrid
Bilbao|España|43.2630|-2.9350|Europe/Madrid
Alicante|España|38.3452|-0.4810|Europe/Madrid
Córdoba|España|37.8882|-4.7794|Europe/Madrid
Valladolid|España|41.6523|-4.7245|Europe/Madrid
Vigo|España|42.2406|-8.7207|Europe/Madrid
Gijón|España|43.5322|-5.6611|Europe/Madrid
A Coruña|España|43.3623|-8.4115|Europe/Madrid
Granada|España|37.1773|-3.5986|Europe/Madrid
Oviedo|España|43.3619|-5.8494|Europe/Madrid
Pamplona|España|42.8125|-1.6458|Europe/Madrid
San Sebastián|España|43.3183|-1.9812|Europe/Madrid
Santander|España|43.4623|-3.8100|Europe/Madrid
Salamanca|España|40.9701|-5.6635|Europe/Madrid
Toledo|España|39.8628|-4.0273|Europe/Madrid
Cádiz|España|36.5271|-6.2886|Europe/Madrid
Almería|España|36.8340|-2.4637|Europe/Madrid
Badajoz|España|38.8794|-6.9707|Europe/Madrid
León|España|42.5987|-5.5671|Europe/Madrid
Logroño|España|42.4627|-2.4450|Europe/Madrid
Santiago de Compostela|España|42.8782|-8.5448|Europe/Madrid
Las Palmas de Gran Canaria|España|28.1235|-15.4363|Atlantic/Canary
Santa Cruz de Tenerife|España|28.4636|-16.2518|Atlantic/Canary
Ciudad de México|México|19.4326|-99.1332|America/Mexico_City
Guadalajara|México|20.6597|-103.3496|America/Mexico_City
Monterrey|México|25.6866|-100.3161|America/Monterrey
Puebla|México|19.0414|-98.2063|America/Mexico_City
Tijuana|México|32.5149|-117.0382|America/Tijuana
León|México|21.1250|-101.6860|America/Mexico_City
Mérida|México|20.9674|-89.5926|America/Merida
Cancún|México|21.1619|-86.8515|America/Cancun
Querétaro|México|20.5888|-100.3899|America/Mexico_City
Oaxaca|México|17.0732|-96.7266|America/Mexico_City
Veracruz|México|19.1738|-96.1342|America/Mexico_City
Chihuahua|México|28.6320|-106.0691|America/Chihuahua
Hermosillo|México|29.0729|-110.9559|America/Hermosillo
Culiacán|México|24.8091|-107.3940|America/Mazatlan
Morelia|México|19.7060|-101.1950|America/Mexico_City
Toluca|México|19.2826|-99.6557|America/Mexico_City
San Luis Potosí|México|22.1565|-100.9855|America/Mexico_City
Aguascalientes|México|21.8853|-102.2916|America/Mexico_City
Acapulco|México|16.8531|-99.8237|America/Mexico_City
Buenos Aires|Argentina|-34.6037|-58.3816|America/Argentina/Buenos_Aires
Córdoba|Argentina|-31.4201|-64.1888|America/Argentina/Cordoba
Rosario|Argentina|-32.9442|-60.6505|America/Argentina/Cordoba
Mendoza|Argentina|-32.8895|-68.8458|America/Argentina/Mendoza
La Plata|Argentina|-34.9205|-57.9536|America/Argentina/Buenos_Aires
Mar del Plata|Argentina|-38.0055|-57.5426|America/Argentina/Buenos_Aires
San Miguel de Tucumán|Argentina|-26.8083|-65.2176|America/Argentina/Tucuman
Salta|Argentina|-24.7821|-65.4232|America/Argentina/Salta
Neuquén|Argentina|-38.9516|-68.0591|America/Argentina/Salta
Santiago|Chile|-33.4489|-70.6693|America/Santiago
Valparaíso|Chile|-33.0472|-71.6127|America/Santiago
Concepción|Chile|-36.8201|-73.0444|America/Santiago
Antofagasta|Chile|-23.6509|-70.3975|America/Santiago
La Serena|Chile|-29.9027|-71.2519|America/Santiago
Temuco|Chile|-38.7359|-72.5904|America/Santiago
Bogotá|Colombia|4.7110|-74.0721|America/Bogota|Bogotá D. C.|1
Medellín|Colombia|6.2442|-75.5812|America/Bogota|Antioquia|1
Cali|Colombia|3.4516|-76.5320|America/Bogota|Valle del Cauca|1
Barranquilla|Colombia|10.9685|-74.7813|America/Bogota|Atlántico|1
Cartagena|Colombia|10.3910|-75.4794|America/Bogota|Bolívar|1
Bucaramanga|Colombia|7.1193|-73.1227|America/Bogota|Santander|1
Pereira|Colombia|4.8133|-75.6961|America/Bogota|Risaralda|1
Cúcuta|Colombia|7.8939|-72.5078|America/Bogota|Norte de Santander|1
Ibagué|Colombia|4.4389|-75.2322|America/Bogota|Tolima|1
Santa Marta|Colombia|11.2408|-74.1990|America/Bogota|Magdalena|1
Villavicencio|Colombia|4.1420|-73.6266|America/Bogota|Meta|1
Manizales|Colombia|5.0703|-75.5138|America/Bogota|Caldas|1
Pasto|Colombia|1.2136|-77.2811|America/Bogota|Nariño|1
Neiva|Colombia|2.9273|-75.2819|America/Bogota|Huila|1
Armenia|Colombia|4.5339|-75.6811|America/Bogota|Quindío|1
Montería|Colombia|8.7479|-75.8814|America/Bogota|Córdoba|1
Valledupar|Colombia|10.4631|-73.2532|America/Bogota|Cesar|1
Popayán|Colombia|2.4448|-76.6147|America/Bogota|Cauca|1
Sincelejo|Colombia|9.3047|-75.3978|America/Bogota|Sucre|1
Tunja|Colombia|5.5446|-73.3576|America/Bogota|Boyacá|1
Riohacha|Colombia|11.5444|-72.9072|America/Bogota|La Guajira|1
Florencia|Colombia|1.6144|-75.6062|America/Bogota|Caquetá|1
Quibdó|Colombia|5.6947|-76.6611|America/Bogota|Chocó|1
Leticia|Colombia|-4.2153|-69.9406|America/Bogota|Amazonas|1
Yopal|Colombia|5.3378|-72.3959|America/Bogota|Casanare|1
Soacha|Colombia|4.5794|-74.2168|America/Bogota|Cundinamarca|1
Bello|Colombia|6.3373|-75.5580|America/Bogota|Antioquia|1
Envigado|Colombia|6.1759|-75.5917|America/Bogota|Antioquia|1
Palmira|Colombia|3.5394|-76.3036|America/Bogota|Valle del Cauca|1
Buenaventura|Colombia|3.8801|-77.0312|America/Bogota|Valle del Cauca|1
Barrancabermeja|Colombia|7.0653|-73.8547|America/Bogota|Santander|1
San Andrés|Colombia|12.5847|-81.7006|America/Bogota|San Andrés y Providencia|1
El Encanto|Colombia|-1.5626|-73.2568|America/Bogota|Amazonas
La Chorrera|Colombia|-1.4889|-72.7293|America/Bogota|Amazonas
La Pedrera|Colombia|-1.6560|-70.2219|America/Bogota|Amazonas
La Victoria|Colombia|-0.1831|-71.0376|America/Bogota|Amazonas
Miriti - Paraná|Colombia|-0.8186|-70.7892|America/Bogota|Amazonas
Puerto Alegría|Colombia|-0.9689|-73.7496|America/Bogota|Amazonas
Puerto Arica|Colombia|-1.9068|-71.1465|America/Bogota|Amazonas
Puerto Nariño|Colombia|-3.6055|-70.4146|America/Bogota|Amazonas
Puerto Santander|Colombia|-1.0987|-71.9391|America/Bogota|Amazonas
Tarapacá|Colombia|-2.8854|-69.7769|America/Bogota|Amazonas
Abejorral|Colombia|5.7893|-75.4273|America/Bogota|Antioquia
Abriaquí|Colombia|6.6315|-76.0644|America/Bogota|Antioquia
Alejandría|Colombia|6.3774|-75.1406|America/Bogota|Antioquia
Amagá|Colombia|6.0400|-75.7031|America/Bogota|Antioquia
Amalfi|Colombia|6.9102|-75.0776|America/Bogota|Antioquia
Andes|Colombia|5.6558|-75.8796|America/Bogota|Antioquia
Angelópolis|Colombia|6.1107|-75.7092|America/Bogota|Antioquia
Angostura|Colombia|6.8851|-75.3347|America/Bogota|Antioquia
Anorí|Colombia|7.0727|-75.1477|America/Bogota|Antioquia
Anza|Colombia|6.3032|-75.8538|America/Bogota|Antioquia
Apartadó|Colombia|7.8830|-76.6259|America/Bogota|Antioquia
Arboletes|Colombia|8.8505|-76.4269|America/Bogota|Antioquia
Argelia|Colombia|5.7313|-75.1426|America/Bogota|Antioquia
Armenia|Colombia|6.1564|-75.7872|America/Bogota|Antioquia
Barbosa|Colombia|6.4381|-75.3314|America/Bogota|Antioquia
Belmira|Colombia|6.6051|-75.6662|America/Bogota|Antioquia
Betania|Colombia|5.7460|-75.9776|America/Bogota|Antioquia
Betulia|Colombia|6.1128|-75.9838|America/Bogota|Antioquia
Briceño|Colombia|7.1110|-75.5515|America/Bogota|Antioquia
Buriticá|Colombia|6.7187|-75.9073|America/Bogota|Antioquia
Cáceres|Colombia|7.5808|-75.3484|America/Bogota|Antioquia
Caicedo|Colombia|6.4051|-75.9826|America/Bogota|Antioquia
Caldas|Colombia|6.0911|-75.6357|America/Bogota|Antioquia
Campamento|Colombia|6.9792|-75.2972|America/Bogota|Antioquia
Cañasgordas|Colombia|6.7499|-76.0254|America/Bogota|Antioquia
Caracolí|Colombia|6.4092|-74.7571|America/Bogota|Antioquia
Caramanta|Colombia|5.5478|-75.6437|America/Bogota|Antioquia
Carepa|Colombia|7.7585|-76.6526|America/Bogota|Antioquia
Carolina|Colombia|6.7244|-75.2817|America/Bogota|Antioquia
Caucasia|Colombia|7.9865|-75.1935|America/Bogota|Antioquia
Chigorodó|Colombia|7.6664|-76.6811|America/Bogota|Antioquia
Cisneros|Colombia|6.5383|-75.0886|America/Bogota|Antioquia
Ciudad Bolívar|Colombia|5.8539|-76.0253|America/Bogota|Antioquia
Cocorná|Colombia|6.0573|-75.1852|America/Bogota|Antioquia
Concepción|Colombia|6.3941|-75.2583|America/Bogota|Antioquia
Concordia|Colombia|6.0464|-75.9070|America/Bogota|Antioquia
Copacabana|Colombia|6.3463|-75.5089|America/Bogota|Antioquia
Dabeiba|Colombia|7.0337|-76.3416|America/Bogota|Antioquia
Don Matías|Colombia|6.4857|-75.3950|America/Bogota|Antioquia
Ebéjico|Colombia|6.3260|-75.7683|America/Bogota|Antioquia
El Bagre|Colombia|7.7444|-74.6789|America/Bogota|Antioquia
El Carmen de Viboral|Colombia|6.0824|-75.3351|America/Bogota|Antioquia
El Santuario|Colombia|6.1383|-75.2642|America/Bogota|Antioquia
Entrerrios|Colombia|6.5654|-75.5169|America/Bogota|Antioquia
Fredonia|Colombia|5.9258|-75.6706|America/Bogota|Antioquia
Frontino|Colombia|6.7011|-76.3232|America/Bogota|Antioquia
Giraldo|Colombia|6.6801|-75.9526|America/Bogota|Antioquia
Girardota|Colombia|6.3775|-75.4488|America/Bogota|Antioquia
Gómez Plata|Colombia|6.6818|-75.2191|America/Bogota|Antioquia
Granada|Colombia|6.1435|-75.1853|America/Bogota|Antioquia
Guadalupe|Colombia|6.8145|-75.2406|America/Bogota|Antioquia
Guarne|Colombia|6.2805|-75.4435|America/Bogota|Antioquia
Guatapé|Colombia|6.2555|-75.1643|America/Bogota|Antioquia
Heliconia|Colombia|6.2169|-75.7445|America/Bogota|Antioquia
Hispania|Colombia|5.7992|-75.9072|America/Bogota|Antioquia
Itagui|Colombia|6.1846|-75.5991|America/Bogota|Antioquia
Ituango|Colombia|7.1712|-75.7640|America/Bogota|Antioquia
Jardín|Colombia|5.5990|-75.8198|America/Bogota|Antioquia
Jericó|Colombia|5.7921|-75.7860|America/Bogota|Antioquia
La Ceja|Colombia|6.0313|-75.4333|America/Bogota|Antioquia
La Estrella|Colombia|6.1577|-75.6432|America/Bogota|Antioquia
La Pintada|Colombia|5.7487|-75.6063|America/Bogota|Antioquia
La Unión|Colombia|5.9743|-75.3619|America/Bogota|Antioquia
Liborina|Colombia|6.6779|-75.8122|America/Bogota|Antioquia
Maceo|Colombia|6.5520|-74.7874|America/Bogota|Antioquia
Marinilla|Colombia|6.1736|-75.3362|America/Bogota|Antioquia
Montebello|Colombia|5.9481|-75.5275|America/Bogota|Antioquia
Municipio de San Pedro de los Milagros|Colombia|6.4614|-75.5578|America/Bogota|Antioquia
Murindó|Colombia|6.9806|-76.8212|America/Bogota|Antioquia
Mutatá|Colombia|7.2441|-76.4356|America/Bogota|Antioquia
Nariño|Colombia|5.6089|-75.1766|America/Bogota|Antioquia
Nechí|Colombia|8.0942|-74.7757|America/Bogota|Antioquia
Necoclí|Colombia|8.4263|-76.7893|America/Bogota|Antioquia
Olaya|Colombia|6.6277|-75.8127|America/Bogota|Antioquia
Peñol|Colombia|6.2343|-75.2257|America/Bogota|Antioquia
Peque|Colombia|7.0212|-75.9093|America/Bogota|Antioquia
Pueblorrico|Colombia|5.7918|-75.8410|America/Bogota|Antioquia
Puerto Berrío|Colombia|6.4916|-74.4033|America/Bogota|Antioquia
Puerto Nare|Colombia|6.1917|-74.5867|America/Bogota|Antioquia
Puerto Triunfo|Colombia|5.8726|-74.6405|America/Bogota|Antioquia
Remedios|Colombia|7.0283|-74.6938|America/Bogota|Antioquia
Retiro|Colombia|6.0586|-75.5031|America/Bogota|Antioquia
Rionegro|Colombia|6.1551|-75.3737|America/Bogota|Antioquia
Sabanalarga|Colombia|6.8489|-75.8171|America/Bogota|Antioquia
Sabaneta|Colombia|6.1382|-75.6085|America/Bogota|Antioquia
Salgar|Colombia|5.9650|-75.9654|America/Bogota|Antioquia
San Andrés de Cuerquía|Colombia|6.9033|-75.6825|America/Bogota|Antioquia
San Carlos|Colombia|6.1879|-74.9931|America/Bogota|Antioquia
San Francisco|Colombia|5.9643|-75.1017|America/Bogota|Antioquia
San Jerónimo|Colombia|6.4434|-75.7281|America/Bogota|Antioquia
San José de La Montaña|Colombia|6.8503|-75.6833|America/Bogota|Antioquia
San Juan de Urabá|Colombia|8.7592|-76.5297|America/Bogota|Antioquia
San Luis|Colombia|6.0434|-74.9937|America/Bogota|Antioquia
San Pedro de Uraba|Colombia|8.2752|-76.3764|America/Bogota|Antioquia
San Rafael|Colombia|6.2944|-75.0259|America/Bogota|Antioquia
San Roque|Colombia|6.4851|-75.0196|America/Bogota|Antioquia
San Vicente Ferrer|Colombia|6.2854|-75.3338|America/Bogota|Antioquia
Santa Bárbara|Colombia|5.8746|-75.5671|America/Bogota|Antioquia
Santa Rosa de Osos|Colombia|6.6474|-75.4603|America/Bogota|Antioquia
Santafé de Antioquia|Colombia|6.5569|-75.8281|America/Bogota|Antioquia
Santo Domingo|Colombia|6.4735|-75.1546|America/Bogota|Antioquia
Segovia|Colombia|7.0799|-74.6989|America/Bogota|Antioquia
Sonson|Colombia|5.7106|-75.3107|America/Bogota|Antioquia
Sopetrán|Colombia|6.5227|-75.7461|America/Bogota|Antioquia
Támesis|Colombia|5.6646|-75.7134|America/Bogota|Antioquia
Tarazá|Colombia|7.5836|-75.4007|America/Bogota|Antioquia
Tarso|Colombia|5.8647|-75.8219|America/Bogota|Antioquia
Titiribí|Colombia|6.0628|-75.7937|America/Bogota|Antioquia
Toledo|Colombia|7.0131|-75.6953|America/Bogota|Antioquia
Turbo|Colombia|8.0926|-76.7282|America/Bogota|Antioquia
Uramita|Colombia|6.8994|-76.1742|America/Bogota|Antioquia
Urrao|Colombia|6.1900|-76.0800|America/Bogota|Antioquia
Valdivia|Colombia|7.2895|-75.3913|America/Bogota|Antioquia
Valparaíso|Colombia|5.6150|-75.6242|America/Bogota|Antioquia
Vegachí|Colombia|6.8167|-74.7870|America/Bogota|Antioquia
Venecia|Colombia|5.9628|-75.7381|America/Bogota|Antioquia
Vigía del Fuerte|Colombia|6.5893|-76.8960|America/Bogota|Antioquia
Yalí|Colombia|6.6746|-74.8343|America/Bogota|Antioquia
Yarumal|Colombia|6.9632|-75.4174|America/Bogota|Antioquia
Yolombó|Colombia|6.5984|-75.0114|America/Bogota|Antioquia
Yondó|Colombia|7.0062|-73.9097|America/Bogota|Antioquia
Zaragoza|Colombia|7.4897|-74.8692|America/Bogota|Antioquia
Arauca|Colombia|7.0847|-70.7591|America/Bogota|Arauca
Arauquita|Colombia|7.0292|-71.4281|America/Bogota|Arauca
Cravo Norte|Colombia|6.3017|-70.2041|America/Bogota|Arauca
Fortul|Colombia|6.7926|-71.7760|America/Bogota|Arauca
Puerto Rondón|Colombia|6.2805|-71.1000|America/Bogota|Arauca
Saravena|Colombia|6.9632|-71.8823|America/Bogota|Arauca
Tame|Colombia|6.4607|-71.7362|America/Bogota|Arauca
Baranoa|Colombia|10.7941|-74.9164|America/Bogota|Atlántico
Campo de La Cruz|Colombia|10.3781|-74.8836|America/Bogota|Atlántico
Candelaria|Colombia|10.4591|-74.8797|America/Bogota|Atlántico
Galapa|Colombia|10.8969|-74.8860|America/Bogota|Atlántico
Juan de Acosta|Colombia|10.8293|-75.0335|America/Bogota|Atlántico
Luruaco|Colombia|10.6392|-75.1458|America/Bogota|Atlántico
Malambo|Colombia|10.8595|-74.7739|America/Bogota|Atlántico
Manatí|Colombia|10.4459|-74.9587|America/Bogota|Atlántico
Palmar de Varela|Colombia|10.7406|-74.7544|America/Bogota|Atlántico
Piojó|Colombia|10.7485|-75.1078|America/Bogota|Atlántico
Polonuevo|Colombia|10.7770|-74.8534|America/Bogota|Atlántico
Ponedera|Colombia|10.6430|-74.7539|America/Bogota|Atlántico
Puerto Colombia|Colombia|10.9878|-74.9547|America/Bogota|Atlántico
Repelón|Colombia|10.4952|-75.1245|America/Bogota|Atlántico
Sabanagrande|Colombia|10.8008|-74.7705|America/Bogota|Atlántico
Sabanalarga|Colombia|10.6307|-74.9221|America/Bogota|Atlántico
Santa Lucía|Colombia|10.3242|-74.9602|America/Bogota|Atlántico
Santo Tomás|Colombia|10.7577|-74.7545|America/Bogota|Atlántico
Soledad|Colombia|10.9184|-74.7646|America/Bogota|Atlántico
Suan|Colombia|10.3335|-74.8802|America/Bogota|Atlántico
Tubará|Colombia|10.9155|-74.9837|America/Bogota|Atlántico
Usiacurí|Colombia|10.7431|-74.9760|America/Bogota|Atlántico
Achí|Colombia|8.5695|-74.5571|America/Bogota|Bolívar
Altos del Rosario|Colombia|8.7916|-74.1656|America/Bogota|Bolívar
Arenal|Colombia|8.4589|-73.9416|America/Bogota|Bolívar
Arjona|Colombia|10.2544|-75.3439|America/Bogota|Bolívar
Arroyohondo|Colombia|10.2522|-75.0198|America/Bogota|Bolívar
Barranco de Loba|Colombia|8.9460|-74.1065|America/Bogota|Bolívar
Calamar|Colombia|10.2338|-74.9424|America/Bogota|Bolívar
Cantagallo|Colombia|7.3793|-73.9155|America/Bogota|Bolívar
Cicuco|Colombia|9.2776|-74.6431|America/Bogota|Bolívar
Clemencia|Colombia|10.5664|-75.3250|America/Bogota|Bolívar
Córdoba|Colombia|9.5861|-74.8270|America/Bogota|Bolívar
El Carmen de Bolívar|Colombia|9.7174|-75.1202|America/Bogota|Bolívar
El Guamo|Colombia|10.0315|-74.9761|America/Bogota|Bolívar
El Peñón|Colombia|8.8654|-73.9115|America/Bogota|Bolívar
Hatillo de Loba|Colombia|8.9564|-74.0782|America/Bogota|Bolívar
Magangué|Colombia|9.2420|-74.7547|America/Bogota|Bolívar
Mahates|Colombia|10.2329|-75.1899|America/Bogota|Bolívar
Margarita|Colombia|9.1560|-74.2662|America/Bogota|Bolívar
Mompós|Colombia|9.2419|-74.4267|America/Bogota|Bolívar
Montecristo|Colombia|8.2971|-74.4733|America/Bogota|Bolívar
Morales|Colombia|8.2762|-73.8680|America/Bogota|Bolívar
Municipio de María la Baja|Colombia|9.9832|-75.3016|America/Bogota|Bolívar
Norosi|Colombia|8.5269|-74.0374|America/Bogota|Bolívar
Pinillos|Colombia|8.9192|-74.4677|America/Bogota|Bolívar
Regidor|Colombia|8.6663|-73.8222|America/Bogota|Bolívar
Río Viejo|Colombia|8.5886|-73.8397|America/Bogota|Bolívar
San Cristóbal|Colombia|10.3696|-75.0734|America/Bogota|Bolívar
San Estanislao|Colombia|10.3931|-75.1408|America/Bogota|Bolívar
San Fernando|Colombia|9.0770|-74.4118|America/Bogota|Bolívar
San Jacinto|Colombia|9.8277|-75.1217|America/Bogota|Bolívar
San Jacinto del Cauca|Colombia|8.2498|-74.7208|America/Bogota|Bolívar
San Juan Nepomuceno|Colombia|9.9516|-75.0820|America/Bogota|Bolívar
San Martín de Loba|Colombia|8.8821|-74.0035|America/Bogota|Bolívar
San Pablo|Colombia|7.4775|-73.9226|America/Bogota|Bolívar
Santa Catalina|Colombia|10.6036|-75.2882|America/Bogota|Bolívar
Santa Rosa|Colombia|10.4447|-75.3697|America/Bogota|Bolívar
Santa Rosa del Sur|Colombia|7.9644|-74.0544|America/Bogota|Bolívar
Simití|Colombia|7.9579|-73.9436|America/Bogota|Bolívar
Soplaviento|Colombia|10.3318|-75.1185|America/Bogota|Bolívar
Talaigua Nuevo|Colombia|9.3035|-74.5648|America/Bogota|Bolívar
Tiquisio|Colombia|8.5567|-74.2635|America/Bogota|Bolívar
Turbaco|Colombia|10.3294|-75.4114|America/Bogota|Bolívar
Turbaná|Colombia|10.2717|-75.4422|America/Bogota|Bolívar
Villanueva|Colombia|10.4436|-75.2731|America/Bogota|Bolívar
Zambrano|Colombia|9.7474|-74.8157|America/Bogota|Bolívar
Almeida|Colombia|4.9708|-73.3797|America/Bogota|Boyacá
Aquitania|Colombia|5.5186|-72.8839|America/Bogota|Boyacá
Arcabuco|Colombia|5.7546|-73.4367|America/Bogota|Boyacá
Belén|Colombia|5.9889|-72.9125|America/Bogota|Boyacá
Berbeo|Colombia|5.2268|-73.1261|America/Bogota|Boyacá
Betéitiva|Colombia|5.9110|-72.8093|America/Bogota|Boyacá
Boavita|Colombia|6.3303|-72.5850|America/Bogota|Boyacá
Boyacá|Colombia|5.4537|-73.3625|America/Bogota|Boyacá
Briceño|Colombia|5.6882|-73.9178|America/Bogota|Boyacá
Buenavista|Colombia|5.5138|-73.9491|America/Bogota|Boyacá
Busbanzá|Colombia|5.8305|-72.8842|America/Bogota|Boyacá
Caldas|Colombia|5.5546|-73.8657|America/Bogota|Boyacá
Campohermoso|Colombia|5.0313|-73.1033|America/Bogota|Boyacá
Cerinza|Colombia|5.9557|-72.9478|America/Bogota|Boyacá
Chinavita|Colombia|5.1672|-73.3682|America/Bogota|Boyacá
Chiquinquirá|Colombia|5.6164|-73.8175|America/Bogota|Boyacá
Chíquiza|Colombia|5.6041|-73.4852|America/Bogota|Boyacá
Chiscas|Colombia|6.5564|-72.5038|America/Bogota|Boyacá
Chita|Colombia|6.1905|-72.4759|America/Bogota|Boyacá
Chitaraque|Colombia|5.9617|-73.4576|America/Bogota|Boyacá
Chivatá|Colombia|5.5582|-73.2820|America/Bogota|Boyacá
Chivor|Colombia|4.8856|-73.3689|America/Bogota|Boyacá
Ciénega|Colombia|5.4087|-73.2957|America/Bogota|Boyacá
Cómbita|Colombia|5.6331|-73.3240|America/Bogota|Boyacá
Coper|Colombia|5.4768|-74.0442|America/Bogota|Boyacá
Corrales|Colombia|5.8297|-72.8433|America/Bogota|Boyacá
Covarachía|Colombia|6.5056|-72.7331|America/Bogota|Boyacá
Cubará|Colombia|7.0058|-72.1057|America/Bogota|Boyacá
Cucaita|Colombia|5.5437|-73.4543|America/Bogota|Boyacá
Cuítiva|Colombia|5.5801|-72.9669|America/Bogota|Boyacá
Duitama|Colombia|5.8245|-73.0341|America/Bogota|Boyacá
El Cocuy|Colombia|6.4115|-72.4488|America/Bogota|Boyacá
El Espino|Colombia|6.4828|-72.4972|America/Bogota|Boyacá
Firavitoba|Colombia|5.6688|-72.9929|America/Bogota|Boyacá
Floresta|Colombia|5.8590|-72.9188|America/Bogota|Boyacá
Gachantivá|Colombia|5.7566|-73.5395|America/Bogota|Boyacá
Gameza|Colombia|5.8026|-72.8059|America/Bogota|Boyacá
Garagoa|Colombia|5.0824|-73.3633|America/Bogota|Boyacá
Guacamayas|Colombia|6.4624|-72.5046|America/Bogota|Boyacá
Guateque|Colombia|5.0062|-73.4727|America/Bogota|Boyacá
Guayatá|Colombia|4.9642|-73.4875|America/Bogota|Boyacá
Güicán|Colombia|6.4655|-72.4154|America/Bogota|Boyacá
Iza|Colombia|5.6120|-72.9793|America/Bogota|Boyacá
Jenesano|Colombia|5.3854|-73.3636|America/Bogota|Boyacá
Jericó|Colombia|6.1459|-72.5708|America/Bogota|Boyacá
La Capilla|Colombia|5.0808|-73.4808|America/Bogota|Boyacá
La Uvita|Colombia|6.3206|-72.5628|America/Bogota|Boyacá
La Victoria|Colombia|5.5258|-74.2361|America/Bogota|Boyacá
Labranzagrande|Colombia|5.5622|-72.5750|America/Bogota|Boyacá
Macanal|Colombia|4.9721|-73.3196|America/Bogota|Boyacá
Maripí|Colombia|5.5519|-74.0086|America/Bogota|Boyacá
Miraflores|Colombia|5.1961|-73.1450|America/Bogota|Boyacá
Mongua|Colombia|5.7508|-72.8034|America/Bogota|Boyacá
Monguí|Colombia|5.7215|-72.8491|America/Bogota|Boyacá
Moniquirá|Colombia|5.8764|-73.5728|America/Bogota|Boyacá
Motavita|Colombia|5.5766|-73.3670|America/Bogota|Boyacá
Muzo|Colombia|5.5353|-74.1078|America/Bogota|Boyacá
Nobsa|Colombia|5.7698|-72.9410|America/Bogota|Boyacá
Nuevo Colón|Colombia|5.3537|-73.4566|America/Bogota|Boyacá
Oicatá|Colombia|5.5955|-73.3082|America/Bogota|Boyacá
Otanche|Colombia|5.6567|-74.1825|America/Bogota|Boyacá
Pachavita|Colombia|5.1486|-73.3994|America/Bogota|Boyacá
Páez|Colombia|5.1011|-73.0512|America/Bogota|Boyacá
Paipa|Colombia|5.7801|-73.1171|America/Bogota|Boyacá
Pajarito|Colombia|5.3475|-72.7207|America/Bogota|Boyacá
Panqueba|Colombia|6.4453|-72.4627|America/Bogota|Boyacá
Pauna|Colombia|5.6586|-73.9825|America/Bogota|Boyacá
Paya|Colombia|5.6249|-72.4235|America/Bogota|Boyacá
Paz de Río|Colombia|5.9845|-72.7505|America/Bogota|Boyacá
Pesca|Colombia|5.5500|-73.0500|America/Bogota|Boyacá
Pisba|Colombia|5.7240|-72.4865|America/Bogota|Boyacá
Puerto Boyacá|Colombia|5.9760|-74.5852|America/Bogota|Boyacá
Quípama|Colombia|5.5194|-74.1776|America/Bogota|Boyacá
Ramiriquí|Colombia|5.4002|-73.3354|America/Bogota|Boyacá
Ráquira|Colombia|5.5379|-73.6320|America/Bogota|Boyacá
Rondón|Colombia|5.3564|-73.2092|America/Bogota|Boyacá
Saboyá|Colombia|5.6964|-73.7693|America/Bogota|Boyacá
Sáchica|Colombia|5.5845|-73.5418|America/Bogota|Boyacá
Samacá|Colombia|5.4927|-73.4854|America/Bogota|Boyacá
San Eduardo|Colombia|5.2240|-73.0770|America/Bogota|Boyacá
San José de Pare|Colombia|6.0175|-73.5470|America/Bogota|Boyacá
San Luis de Gaceno|Colombia|4.8205|-73.1685|America/Bogota|Boyacá
San Mateo|Colombia|6.4020|-72.5531|America/Bogota|Boyacá
San Miguel de Sema|Colombia|5.5185|-73.7224|America/Bogota|Boyacá
San Pablo de Borbur|Colombia|5.6514|-74.0699|America/Bogota|Boyacá
Santa María|Colombia|4.8605|-73.2623|America/Bogota|Boyacá
Santa Rosa de Viterbo|Colombia|5.8740|-72.9822|America/Bogota|Boyacá
Santa Sofía|Colombia|5.7091|-73.6040|America/Bogota|Boyacá
Santana|Colombia|6.0575|-73.4811|America/Bogota|Boyacá
Sativanorte|Colombia|6.1316|-72.7090|America/Bogota|Boyacá
Sativasur|Colombia|6.0933|-72.7124|America/Bogota|Boyacá
Siachoque|Colombia|5.5124|-73.2444|America/Bogota|Boyacá
Soatá|Colombia|6.3337|-72.6828|America/Bogota|Boyacá
Socha|Colombia|5.9293|-72.7007|America/Bogota|Boyacá
Socotá|Colombia|6.0403|-72.6351|America/Bogota|Boyacá
Sogamoso|Colombia|5.7143|-72.9339|America/Bogota|Boyacá
Somondoco|Colombia|4.9850|-73.4324|America/Bogota|Boyacá
Sora|Colombia|5.5651|-73.4502|America/Bogota|Boyacá
Soracá|Colombia|5.5005|-73.3330|America/Bogota|Boyacá
Sotaquirá|Colombia|5.7648|-73.2476|America/Bogota|Boyacá
Susacón|Colombia|6.2298|-72.6901|America/Bogota|Boyacá
Sutamarchán|Colombia|5.6154|-73.6170|America/Bogota|Boyacá
Sutatenza|Colombia|5.0264|-73.4337|America/Bogota|Boyacá
Tasco|Colombia|5.9104|-72.7800|America/Bogota|Boyacá
Tenza|Colombia|5.0708|-73.4246|America/Bogota|Boyacá
Tibaná|Colombia|5.3173|-73.3966|America/Bogota|Boyacá
Tibasosa|Colombia|5.7500|-73.0000|America/Bogota|Boyacá
Tinjacá|Colombia|5.5792|-73.6449|America/Bogota|Boyacá
Tipacoque|Colombia|6.4203|-72.6918|America/Bogota|Boyacá
Toca|Colombia|5.5639|-73.1840|America/Bogota|Boyacá
Togüí|Colombia|5.8943|-73.5137|America/Bogota|Boyacá
Tópaga|Colombia|5.7598|-72.8258|America/Bogota|Boyacá
Tota|Colombia|5.5583|-72.9876|America/Bogota|Boyacá
Tununguá|Colombia|5.7297|-73.9414|America/Bogota|Boyacá
Turmequé|Colombia|5.3236|-73.4907|America/Bogota|Boyacá
Tuta|Colombia|5.6897|-73.2278|America/Bogota|Boyacá
Tutazá|Colombia|6.0323|-72.8564|America/Bogota|Boyacá
Umbita|Colombia|5.1841|-73.4834|America/Bogota|Boyacá
Ventaquemada|Colombia|5.3675|-73.5208|America/Bogota|Boyacá
Villa de Leyva|Colombia|5.6341|-73.5244|America/Bogota|Boyacá
Viracachá|Colombia|5.4364|-73.2961|America/Bogota|Boyacá
Zetaquira|Colombia|5.2821|-73.1690|America/Bogota|Boyacá
Aguadas|Colombia|5.6116|-75.4562|America/Bogota|Caldas
Anserma|Colombia|5.2043|-75.7917|America/Bogota|Caldas
Aranzazu|Colombia|5.2710|-75.4903|America/Bogota|Caldas
Belalcázar|Colombia|4.9950|-75.8123|America/Bogota|Caldas
Chinchiná|Colombia|4.9832|-75.6049|America/Bogota|Caldas
Filadelfia|Colombia|5.2967|-75.5621|America/Bogota|Caldas
La Dorada|Colombia|5.4478|-74.6631|America/Bogota|Caldas
La Merced|Colombia|5.3806|-75.5884|America/Bogota|Caldas
Manzanares|Colombia|5.2331|-75.1517|America/Bogota|Caldas
Marmato|Colombia|5.4750|-75.6004|America/Bogota|Caldas
Marquetalia|Colombia|5.2966|-75.0550|America/Bogota|Caldas
Marulanda|Colombia|5.2839|-75.2602|America/Bogota|Caldas
Neira|Colombia|5.1665|-75.5199|America/Bogota|Caldas
Norcasia|Colombia|5.5754|-74.8883|America/Bogota|Caldas
Pácora|Colombia|5.5271|-75.4593|America/Bogota|Caldas
Palestina|Colombia|5.0205|-75.6222|America/Bogota|Caldas
Pensilvania|Colombia|5.3835|-75.1612|America/Bogota|Caldas
Riosucio|Colombia|5.4213|-75.7027|America/Bogota|Caldas
Risaralda|Colombia|5.1644|-75.7669|America/Bogota|Caldas
Salamina|Colombia|5.4073|-75.4875|America/Bogota|Caldas
Samaná|Colombia|5.4126|-74.9922|America/Bogota|Caldas
San José|Colombia|5.0807|-75.7917|America/Bogota|Caldas
Supía|Colombia|5.4518|-75.6511|America/Bogota|Caldas
Victoria|Colombia|5.3165|-74.9110|America/Bogota|Caldas
Villamaría|Colombia|5.0451|-75.5125|America/Bogota|Caldas
Viterbo|Colombia|5.0626|-75.8719|America/Bogota|Caldas
Albania|Colombia|1.3287|-75.8782|America/Bogota|Caquetá
Belén de Los Andaquies|Colombia|1.4183|-75.8775|America/Bogota|Caquetá
Cartagena del Chairá|Colombia|1.3349|-74.8429|America/Bogota|Caquetá
Curillo|Colombia|1.0333|-75.9191|America/Bogota|Caquetá
El Doncello|Colombia|1.6782|-75.2847|America/Bogota|Caquetá
El Paujil|Colombia|1.5701|-75.3286|America/Bogota|Caquetá
La Montañita|Colombia|1.4802|-75.4366|America/Bogota|Caquetá
Milán|Colombia|1.2903|-75.5076|America/Bogota|Caquetá
Morelia|Colombia|1.4875|-75.7258|America/Bogota|Caquetá
Puerto Rico|Colombia|1.9100|-75.1593|America/Bogota|Caquetá
San José del Fragua|Colombia|1.3320|-75.9741|America/Bogota|Caquetá
San Vicente del Caguán|Colombia|2.1217|-74.7661|America/Bogota|Caquetá
Solano|Colombia|0.6994|-75.2535|America/Bogota|Caquetá
Solita|Colombia|0.8752|-75.6194|America/Bogota|Caquetá
Valparaíso|Colombia|1.1940|-75.7075|America/Bogota|Caquetá
Aguazul|Colombia|5.1728|-72.5471|America/Bogota|Casanare
Chameza|Colombia|5.2142|-72.8695|America/Bogota|Casanare
Hato Corozal|Colombia|6.1628|-70.9969|America/Bogota|Casanare
La Salina|Colombia|6.1316|-72.3384|America/Bogota|Casanare
Maní|Colombia|4.8164|-72.2795|America/Bogota|Casanare
Monterrey|Colombia|4.8780|-72.8958|America/Bogota|Casanare
Nunchía|Colombia|5.5444|-72.1014|America/Bogota|Casanare
Orocué|Colombia|4.7904|-71.3392|America/Bogota|Casanare
Paz de Ariporo|Colombia|5.8815|-71.8917|America/Bogota|Casanare
Pore|Colombia|5.7279|-71.9927|America/Bogota|Casanare
Recetor|Colombia|5.2295|-72.7610|America/Bogota|Casanare
Sabanalarga|Colombia|4.8543|-73.0400|America/Bogota|Casanare
Sácama|Colombia|6.0991|-72.2488|America/Bogota|Casanare
San Luis de Palenque|Colombia|5.4214|-71.7317|America/Bogota|Casanare
Támara|Colombia|5.8300|-72.1629|America/Bogota|Casanare
Tauramena|Colombia|5.0179|-72.7468|America/Bogota|Casanare
Trinidad|Colombia|5.4085|-71.6620|America/Bogota|Casanare
Villanueva|Colombia|4.6121|-72.9276|America/Bogota|Casanare
Almaguer|Colombia|1.9147|-76.8548|America/Bogota|Cauca
Argelia|Colombia|2.2556|-77.2488|America/Bogota|Cauca
Balboa|Colombia|2.0418|-77.2165|America/Bogota|Cauca
Bolívar|Colombia|1.8399|-76.9689|America/Bogota|Cauca
Buenos Aires|Colombia|3.0482|-76.6307|America/Bogota|Cauca
Cajibío|Colombia|2.6227|-76.5704|America/Bogota|Cauca
Caldono|Colombia|2.7974|-76.4832|America/Bogota|Cauca
Caloto|Colombia|3.0359|-76.4079|America/Bogota|Cauca
Corinto|Colombia|3.1730|-76.2627|America/Bogota|Cauca
El Tambo|Colombia|2.4520|-76.8103|America/Bogota|Cauca
Florencia|Colombia|1.6832|-77.0733|America/Bogota|Cauca
Guachene|Colombia|3.1333|-76.3927|America/Bogota|Cauca
Guapi|Colombia|2.5708|-77.8854|America/Bogota|Cauca
Inzá|Colombia|2.5545|-76.0672|America/Bogota|Cauca
Jambaló|Colombia|2.7776|-76.3244|America/Bogota|Cauca
La Sierra|Colombia|2.1784|-76.7626|America/Bogota|Cauca
La Vega|Colombia|2.0019|-76.7789|America/Bogota|Cauca
Mercaderes|Colombia|1.8050|-77.1828|America/Bogota|Cauca
Miranda|Colombia|3.2499|-76.2281|America/Bogota|Cauca
Morales|Colombia|2.7545|-76.6279|America/Bogota|Cauca
Municipio de López de Micay|Colombia|2.8454|-77.2479|America/Bogota|Cauca
Padilla|Colombia|3.2238|-76.3131|America/Bogota|Cauca
Paez|Colombia|2.6464|-75.9727|America/Bogota|Cauca
Patía|Colombia|2.1170|-76.9821|America/Bogota|Cauca
Piamonte|Colombia|1.1200|-76.3213|America/Bogota|Cauca
Piendamó|Colombia|2.7021|-76.5974|America/Bogota|Cauca
Puerto Tejada|Colombia|3.2323|-76.4178|America/Bogota|Cauca
Puracé|Colombia|2.3425|-76.4958|America/Bogota|Cauca
Rosas|Colombia|2.2609|-76.7399|America/Bogota|Cauca
San Sebastián|Colombia|1.8386|-76.7719|America/Bogota|Cauca
Santa Rosa|Colombia|1.7027|-76.5739|America/Bogota|Cauca
Santander de Quilichao|Colombia|3.0097|-76.4850|America/Bogota|Cauca
Silvia|Colombia|2.6156|-76.3826|America/Bogota|Cauca
Sotara|Colombia|2.2546|-76.6109|America/Bogota|Cauca
Suárez|Colombia|2.9539|-76.6964|America/Bogota|Cauca
Sucre|Colombia|2.0381|-76.9245|America/Bogota|Cauca
Timbío|Colombia|2.3502|-76.6834|America/Bogota|Cauca
Timbiquí|Colombia|2.7717|-77.6654|America/Bogota|Cauca
Toribio|Colombia|2.9548|-76.2684|America/Bogota|Cauca
Totoró|Colombia|2.5111|-76.4018|America/Bogota|Cauca
Villa Rica|Colombia|3.1748|-76.4620|America/Bogota|Cauca
Aguachica|Colombia|8.3084|-73.6166|America/Bogota|Cesar
Agustín Codazzi|Colombia|10.0367|-73.2356|America/Bogota|Cesar
Astrea|Colombia|9.4983|-73.9759|America/Bogota|Cesar
Becerril|Colombia|9.7041|-73.2793|America/Bogota|Cesar
Bosconia|Colombia|9.9711|-73.8882|America/Bogota|Cesar
Chimichagua|Colombia|9.2578|-73.8123|America/Bogota|Cesar
Chiriguaná|Colombia|9.3624|-73.6031|America/Bogota|Cesar
Curumaní|Colombia|9.1999|-73.5427|America/Bogota|Cesar
El Copey|Colombia|10.1503|-73.9614|America/Bogota|Cesar
El Paso|Colombia|9.6572|-73.7468|America/Bogota|Cesar
Gamarra|Colombia|8.3229|-73.7423|America/Bogota|Cesar
González|Colombia|8.3902|-73.3805|America/Bogota|Cesar
La Gloria|Colombia|8.6195|-73.8021|America/Bogota|Cesar
La Jagua de Ibirico|Colombia|9.5623|-73.3341|America/Bogota|Cesar
La Paz|Colombia|10.3844|-73.1733|America/Bogota|Cesar
Manaure|Colombia|10.3928|-73.0325|America/Bogota|Cesar
Pailitas|Colombia|8.9567|-73.6238|America/Bogota|Cesar
Pelaya|Colombia|8.6882|-73.6645|America/Bogota|Cesar
Pueblo Bello|Colombia|10.4171|-73.5804|America/Bogota|Cesar
Río de Oro|Colombia|8.2922|-73.3849|America/Bogota|Cesar
San Alberto|Colombia|7.7611|-73.3922|America/Bogota|Cesar
San Diego|Colombia|10.3338|-73.1805|America/Bogota|Cesar
San Martín|Colombia|8.0018|-73.5114|America/Bogota|Cesar
Tamalameque|Colombia|8.8522|-73.8123|America/Bogota|Cesar
Acandí|Colombia|8.5116|-77.2772|America/Bogota|Chocó
Alto Baudo|Colombia|5.5162|-76.9743|America/Bogota|Chocó
Atrato|Colombia|5.5311|-76.6358|America/Bogota|Chocó
Bagadó|Colombia|5.4109|-76.4154|America/Bogota|Chocó
Bahía Solano|Colombia|6.2252|-77.3915|America/Bogota|Chocó
Bajo Baudó|Colombia|4.9550|-77.3641|America/Bogota|Chocó
Bojaya|Colombia|6.5564|-76.8839|America/Bogota|Chocó
Carmen del Darien|Colombia|7.1578|-76.9711|America/Bogota|Chocó
Cértegui|Colombia|5.3715|-76.6041|America/Bogota|Chocó
Condoto|Colombia|5.0919|-76.6505|America/Bogota|Chocó
El Cantón del San Pablo|Colombia|5.3354|-76.7269|America/Bogota|Chocó
El Carmen de Atrato|Colombia|5.8333|-76.2500|America/Bogota|Chocó
El Litoral del San Juan|Colombia|4.2577|-77.3648|America/Bogota|Chocó
Istmina|Colombia|5.1596|-76.6861|America/Bogota|Chocó
Juradó|Colombia|7.0042|-77.6514|America/Bogota|Chocó
Lloró|Colombia|5.4979|-76.5476|America/Bogota|Chocó
Medio Atrato|Colombia|5.9946|-76.7812|America/Bogota|Chocó
Medio Baudó|Colombia|5.1931|-76.9505|America/Bogota|Chocó
Medio San Juan|Colombia|5.0928|-76.6953|America/Bogota|Chocó
Nóvita|Colombia|4.8957|-76.2344|America/Bogota|Chocó
Nuquí|Colombia|5.6701|-77.2875|America/Bogota|Chocó
Río Iro|Colombia|5.1858|-76.4723|America/Bogota|Chocó
Río Quito|Colombia|5.4831|-76.7399|America/Bogota|Chocó
Riosucio|Colombia|7.4435|-77.1196|America/Bogota|Chocó
San José del Palmar|Colombia|4.9466|-76.2223|America/Bogota|Chocó
Sipí|Colombia|4.6534|-76.6435|America/Bogota|Chocó
Tadó|Colombia|5.2635|-76.5617|America/Bogota|Chocó
Unguía|Colombia|8.0436|-77.0914|America/Bogota|Chocó
Unión Panamericana|Colombia|5.2807|-76.6303|America/Bogota|Chocó
Ayapel|Colombia|8.3137|-75.1398|America/Bogota|Córdoba
Buenavista|Colombia|8.2225|-75.4817|America/Bogota|Córdoba
Canalete|Colombia|8.7856|-76.2407|America/Bogota|Córdoba
Cereté|Colombia|8.8848|-75.7905|America/Bogota|Córdoba
Chimá|Colombia|9.1489|-75.6284|America/Bogota|Córdoba
Chinú|Colombia|9.1057|-75.3981|America/Bogota|Córdoba
Ciénaga de Oro|Colombia|8.8744|-75.6203|America/Bogota|Córdoba
Cotorra|Colombia|9.0389|-75.7897|America/Bogota|Córdoba
La Apartada|Colombia|8.0479|-75.3010|America/Bogota|Córdoba
Lorica|Colombia|9.2365|-75.8135|America/Bogota|Córdoba
Los Córdobas|Colombia|8.8940|-76.3546|America/Bogota|Córdoba
Momil|Colombia|9.2377|-75.6749|America/Bogota|Córdoba
Moñitos|Colombia|9.2455|-76.1302|America/Bogota|Córdoba
Montelíbano|Colombia|7.7613|-75.9217|America/Bogota|Córdoba
Planeta Rica|Colombia|8.3333|-75.5833|America/Bogota|Córdoba
Pueblo Nuevo|Colombia|8.5012|-75.5080|America/Bogota|Córdoba
Puerto Escondido|Colombia|9.0181|-76.2641|America/Bogota|Córdoba
Puerto Libertador|Colombia|7.6818|-75.7831|America/Bogota|Córdoba
Purísima|Colombia|9.2366|-75.7219|America/Bogota|Córdoba
Sahagún|Colombia|8.9462|-75.4428|America/Bogota|Córdoba
San Andrés Sotavento|Colombia|9.1448|-75.5088|America/Bogota|Córdoba
San Antero|Colombia|9.3741|-75.7589|America/Bogota|Córdoba
San Bernardo del Viento|Colombia|9.3533|-75.9524|America/Bogota|Córdoba
San Carlos|Colombia|8.7958|-75.6995|America/Bogota|Córdoba
San Jose De Ure|Colombia|7.7864|-75.5337|America/Bogota|Córdoba
San Pelayo|Colombia|8.9583|-75.8363|America/Bogota|Córdoba
Tierralta|Colombia|8.1736|-76.0592|America/Bogota|Córdoba
Tuchin|Colombia|9.1866|-75.5547|America/Bogota|Córdoba
Valencia|Colombia|8.2580|-76.1493|America/Bogota|Córdoba
Agua de Dios|Colombia|4.3765|-74.6700|America/Bogota|Cundinamarca
Albán|Colombia|4.8766|-74.4377|America/Bogota|Cundinamarca
Anapoima|Colombia|4.5510|-74.5352|America/Bogota|Cundinamarca
Anolaima|Colombia|4.7633|-74.4647|America/Bogota|Cundinamarca
Apulo|Colombia|4.5195|-74.5929|America/Bogota|Cundinamarca
Arbeláez|Colombia|4.2725|-74.4151|America/Bogota|Cundinamarca
Beltrán|Colombia|4.8017|-74.7418|America/Bogota|Cundinamarca
Bituima|Colombia|4.8725|-74.5392|America/Bogota|Cundinamarca
Bojacá|Colombia|4.7318|-74.3413|America/Bogota|Cundinamarca
Cabrera|Colombia|3.9860|-74.4828|America/Bogota|Cundinamarca
Cachipay|Colombia|4.7042|-74.4871|America/Bogota|Cundinamarca
Cajicá|Colombia|4.9186|-74.0280|America/Bogota|Cundinamarca
Caparrapí|Colombia|5.3464|-74.4915|America/Bogota|Cundinamarca
Caqueza|Colombia|4.4057|-73.9468|America/Bogota|Cundinamarca
Carmen de Carupa|Colombia|5.3486|-73.9017|America/Bogota|Cundinamarca
Chaguaní|Colombia|4.9483|-74.5939|America/Bogota|Cundinamarca
Chía|Colombia|4.8588|-74.0587|America/Bogota|Cundinamarca
Chipaque|Colombia|4.4425|-74.0442|America/Bogota|Cundinamarca
Choachí|Colombia|4.5290|-73.9227|America/Bogota|Cundinamarca
Chocontá|Colombia|5.1447|-73.6858|America/Bogota|Cundinamarca
Cogua|Colombia|5.0605|-73.9792|America/Bogota|Cundinamarca
Cota|Colombia|4.8094|-74.0980|America/Bogota|Cundinamarca
Cucunubá|Colombia|5.2496|-73.7661|America/Bogota|Cundinamarca
El Colegio|Colombia|4.5605|-74.4261|America/Bogota|Cundinamarca
El Peñón|Colombia|5.2526|-74.2907|America/Bogota|Cundinamarca
El Rosal|Colombia|4.8531|-74.2600|America/Bogota|Cundinamarca
Facatativá|Colombia|4.8137|-74.3545|America/Bogota|Cundinamarca
Fomeque|Colombia|4.4880|-73.8975|America/Bogota|Cundinamarca
Fosca|Colombia|4.3392|-73.9385|America/Bogota|Cundinamarca
Funza|Colombia|4.7164|-74.2120|America/Bogota|Cundinamarca
Fúquene|Colombia|5.4043|-73.7964|America/Bogota|Cundinamarca
Fusagasugá|Colombia|4.3365|-74.3638|America/Bogota|Cundinamarca
Gachala|Colombia|4.6924|-73.5204|America/Bogota|Cundinamarca
Gachancipá|Colombia|4.9911|-73.8715|America/Bogota|Cundinamarca
Gachetá|Colombia|4.8185|-73.6366|America/Bogota|Cundinamarca
Gama|Colombia|4.7629|-73.6109|America/Bogota|Cundinamarca
Girardot|Colombia|4.3180|-74.8350|America/Bogota|Cundinamarca
Granada|Colombia|4.5200|-74.3526|America/Bogota|Cundinamarca
Guachetá|Colombia|5.3842|-73.6862|America/Bogota|Cundinamarca
Guaduas|Colombia|5.0669|-74.5950|America/Bogota|Cundinamarca
Guasca|Colombia|4.8660|-73.8775|America/Bogota|Cundinamarca
Guataquí|Colombia|4.5157|-74.7893|America/Bogota|Cundinamarca
Guatavita|Colombia|4.9366|-73.8331|America/Bogota|Cundinamarca
Guayabal de Siquima|Colombia|4.8774|-74.4674|America/Bogota|Cundinamarca
Guayabetal|Colombia|4.2147|-73.8172|America/Bogota|Cundinamarca
Gutiérrez|Colombia|4.2547|-74.0025|America/Bogota|Cundinamarca
Jerusalén|Colombia|4.5631|-74.6952|America/Bogota|Cundinamarca
Junín|Colombia|4.7903|-73.6601|America/Bogota|Cundinamarca
La Calera|Colombia|4.7207|-73.9693|America/Bogota|Cundinamarca
La Mesa|Colombia|4.6537|-74.4732|America/Bogota|Cundinamarca
La Palma|Colombia|5.3592|-74.3905|America/Bogota|Cundinamarca
La Peña|Colombia|5.1985|-74.3937|America/Bogota|Cundinamarca
La Vega|Colombia|4.9738|-74.3448|America/Bogota|Cundinamarca
Lenguazaque|Colombia|5.3071|-73.7115|America/Bogota|Cundinamarca
Macheta|Colombia|5.0815|-73.6076|America/Bogota|Cundinamarca
Madrid|Colombia|4.7325|-74.2642|America/Bogota|Cundinamarca
Manta|Colombia|5.0086|-73.5412|America/Bogota|Cundinamarca
Medina|Colombia|4.5100|-73.3498|America/Bogota|Cundinamarca
Mosquera|Colombia|4.7059|-74.2302|America/Bogota|Cundinamarca
Nariño|Colombia|4.3978|-74.8273|America/Bogota|Cundinamarca
Nemocón|Colombia|5.0677|-73.8777|America/Bogota|Cundinamarca
Nilo|Colombia|4.3060|-74.6208|America/Bogota|Cundinamarca
Nimaima|Colombia|5.1261|-74.3850|America/Bogota|Cundinamarca
Nocaima|Colombia|5.0670|-74.3844|America/Bogota|Cundinamarca
Pacho|Colombia|5.1328|-74.1598|America/Bogota|Cundinamarca
Paime|Colombia|5.3705|-74.1522|America/Bogota|Cundinamarca
Pandi|Colombia|4.1911|-74.4875|America/Bogota|Cundinamarca
Paratebueno|Colombia|4.3758|-73.2155|America/Bogota|Cundinamarca
Pasca|Colombia|4.3072|-74.3006|America/Bogota|Cundinamarca
Puerto Salgar|Colombia|5.4630|-74.6544|America/Bogota|Cundinamarca
Pulí|Colombia|4.6812|-74.7141|America/Bogota|Cundinamarca
Quebradanegra|Colombia|5.1174|-74.4794|America/Bogota|Cundinamarca
Quetame|Colombia|4.3323|-73.8614|America/Bogota|Cundinamarca
Quipile|Colombia|4.7452|-74.5338|America/Bogota|Cundinamarca
Ricaurte|Colombia|4.2808|-74.7647|America/Bogota|Cundinamarca
San Antonio del Tequendama|Colombia|4.6162|-74.3520|America/Bogota|Cundinamarca
San Bernardo|Colombia|4.1786|-74.4231|America/Bogota|Cundinamarca
San Cayetano|Colombia|5.3169|-74.0714|America/Bogota|Cundinamarca
San Francisco|Colombia|4.9634|-74.2661|America/Bogota|Cundinamarca
San Juan de Río Seco|Colombia|4.8308|-74.6825|America/Bogota|Cundinamarca
Sasaima|Colombia|4.9289|-74.4280|America/Bogota|Cundinamarca
Sesquilé|Colombia|5.0446|-73.7972|America/Bogota|Cundinamarca
Sibaté|Colombia|4.4915|-74.2596|America/Bogota|Cundinamarca
Silvania|Colombia|4.4037|-74.3867|America/Bogota|Cundinamarca
Simijaca|Colombia|5.5029|-73.8523|America/Bogota|Cundinamarca
Sopó|Colombia|4.9075|-73.9384|America/Bogota|Cundinamarca
Subachoque|Colombia|4.9261|-74.1730|America/Bogota|Cundinamarca
Suesca|Colombia|5.1029|-73.7985|America/Bogota|Cundinamarca
Supatá|Colombia|5.0610|-74.2372|America/Bogota|Cundinamarca
Susa|Colombia|5.4519|-73.8144|America/Bogota|Cundinamarca
Sutatausa|Colombia|5.2478|-73.8524|America/Bogota|Cundinamarca
Tabio|Colombia|4.9173|-74.0936|America/Bogota|Cundinamarca
Tausa|Colombia|5.1990|-73.8913|America/Bogota|Cundinamarca
Tena|Colombia|4.6600|-74.3926|America/Bogota|Cundinamarca
Tenjo|Colombia|4.8727|-74.1444|America/Bogota|Cundinamarca
Tibacuy|Colombia|4.3500|-74.4518|America/Bogota|Cundinamarca
Tibirita|Colombia|5.0523|-73.5046|America/Bogota|Cundinamarca
Tocaima|Colombia|4.4582|-74.6343|America/Bogota|Cundinamarca
Tocancipá|Colombia|4.9653|-73.9130|America/Bogota|Cundinamarca
Topaipí|Colombia|5.3346|-74.3029|America/Bogota|Cundinamarca
Ubalá|Colombia|4.8082|-73.4770|America/Bogota|Cundinamarca
Ubaque|Colombia|4.4867|-73.9375|America/Bogota|Cundinamarca
Une|Colombia|4.4031|-74.0253|America/Bogota|Cundinamarca
Útica|Colombia|5.1873|-74.4810|America/Bogota|Cundinamarca
Venecia|Colombia|4.0881|-74.4775|America/Bogota|Cundinamarca
Vergara|Colombia|5.1184|-74.3455|America/Bogota|Cundinamarca
Vianí|Colombia|4.8738|-74.5624|America/Bogota|Cundinamarca
Villa de San Diego de Ubate|Colombia|5.3093|-73.8157|America/Bogota|Cundinamarca
Villagómez|Colombia|5.2737|-74.1961|America/Bogota|Cundinamarca
Villapinzón|Colombia|5.2162|-73.5949|America/Bogota|Cundinamarca
Villeta|Colombia|5.0089|-74.4723|America/Bogota|Cundinamarca
Viotá|Colombia|4.4371|-74.5216|America/Bogota|Cundinamarca
Yacopí|Colombia|5.4595|-74.3382|America/Bogota|Cundinamarca
Zipacón|Colombia|4.7588|-74.3802|America/Bogota|Cundinamarca
Zipaquirá|Colombia|5.0221|-74.0048|America/Bogota|Cundinamarca
Barranco Minas|Colombia|3.0990|-69.5830|America/Bogota|Guainía
Cacahual|Colombia|3.3253|-67.6240|America/Bogota|Guainía
Inírida|Colombia|3.8653|-67.9239|America/Bogota|Guainía
La Guadalupe|Colombia|1.3958|-67.0015|America/Bogota|Guainía
Mapiripana|Colombia|2.8100|-70.2857|America/Bogota|Guainía
Morichal|Colombia|2.4298|-69.8328|America/Bogota|Guainía
Pana Pana|Colombia|1.9625|-69.1260|America/Bogota|Guainía
Puerto Colombia|Colombia|2.4390|-68.1642|America/Bogota|Guainía
San Felipe|Colombia|2.1432|-67.3412|America/Bogota|Guainía
Calamar|Colombia|1.9596|-72.6531|America/Bogota|Guaviare
El Retorno|Colombia|2.3302|-72.6277|America/Bogota|Guaviare
Miraflores|Colombia|1.3367|-71.9511|America/Bogota|Guaviare
San José del Guaviare|Colombia|2.5680|-72.6397|America/Bogota|Guaviare
Acevedo|Colombia|1.7047|-76.0061|America/Bogota|Huila
Agrado|Colombia|2.2572|-75.7714|America/Bogota|Huila
Aipe|Colombia|3.2220|-75.2374|America/Bogota|Huila
Algeciras|Colombia|2.5279|-75.2820|America/Bogota|Huila
Altamira|Colombia|2.0628|-75.7872|America/Bogota|Huila
Baraya|Colombia|3.1533|-75.0531|America/Bogota|Huila
Campoalegre|Colombia|2.6849|-75.3231|America/Bogota|Huila
Colombia|Colombia|3.3761|-74.8015|America/Bogota|Huila
Elías|Colombia|2.0117|-75.9397|America/Bogota|Huila
Garzón|Colombia|2.1959|-75.6278|America/Bogota|Huila
Gigante|Colombia|2.3800|-75.5363|America/Bogota|Huila
Guadalupe|Colombia|2.0248|-75.7559|America/Bogota|Huila
Hobo|Colombia|2.5833|-75.4500|America/Bogota|Huila
Isnos|Colombia|1.9287|-76.2110|America/Bogota|Huila
La Argentina|Colombia|2.1976|-75.9799|America/Bogota|Huila
La Plata|Colombia|2.3934|-75.8923|America/Bogota|Huila
Municipio de Íquira|Colombia|2.6487|-75.6346|America/Bogota|Huila
Nátaga|Colombia|2.5436|-75.8085|America/Bogota|Huila
Oporapa|Colombia|2.0238|-75.9959|America/Bogota|Huila
Paicol|Colombia|2.4496|-75.7750|America/Bogota|Huila
Palermo|Colombia|2.8891|-75.4346|America/Bogota|Huila
Palestina|Colombia|1.7236|-76.1340|America/Bogota|Huila
Pital|Colombia|2.2665|-75.8044|America/Bogota|Huila
Pitalito|Colombia|1.8213|-76.1226|America/Bogota|Huila
Rivera|Colombia|2.7772|-75.2564|America/Bogota|Huila
Saladoblanco|Colombia|1.9924|-76.0434|America/Bogota|Huila
San Agustín|Colombia|1.9243|-76.4157|America/Bogota|Huila
Santa María|Colombia|2.9390|-75.5858|America/Bogota|Huila
Suaza|Colombia|1.9761|-75.7945|America/Bogota|Huila
Tarqui|Colombia|2.1125|-75.8242|America/Bogota|Huila
Tello|Colombia|3.0669|-75.1378|America/Bogota|Huila
Teruel|Colombia|2.7419|-75.5674|America/Bogota|Huila
Tesalia|Colombia|2.4859|-75.7292|America/Bogota|Huila
Timaná|Colombia|1.9714|-75.9312|America/Bogota|Huila
Villavieja|Colombia|3.2205|-75.2186|America/Bogota|Huila
Yaguará|Colombia|2.6635|-75.5175|America/Bogota|Huila
Albania|Colombia|11.1610|-72.5924|America/Bogota|La Guajira
Barrancas|Colombia|10.9567|-72.7946|America/Bogota|La Guajira
Dibulla|Colombia|11.2725|-73.3091|America/Bogota|La Guajira
Distracción|Colombia|10.8978|-72.8867|America/Bogota|La Guajira
El Molino|Colombia|10.6530|-72.9246|America/Bogota|La Guajira
Fonseca|Colombia|10.8861|-72.8487|America/Bogota|La Guajira
Hatonuevo|Colombia|11.0694|-72.7669|America/Bogota|La Guajira
La Jagua del Pilar|Colombia|10.5102|-73.0718|America/Bogota|La Guajira
Maicao|Colombia|11.3784|-72.2395|America/Bogota|La Guajira
Manaure|Colombia|11.7751|-72.4445|America/Bogota|La Guajira
San Juan del Cesar|Colombia|10.7711|-73.0031|America/Bogota|La Guajira
Uribia|Colombia|11.7150|-72.2659|America/Bogota|La Guajira
Urumita|Colombia|10.5610|-73.0134|America/Bogota|La Guajira
Villanueva|Colombia|10.6077|-72.9790|America/Bogota|La Guajira
Algarrobo|Colombia|10.1862|-74.0609|America/Bogota|Magdalena
Aracataca|Colombia|10.5918|-74.1898|America/Bogota|Magdalena
Ariguaní|Colombia|9.8498|-74.2363|America/Bogota|Magdalena
Cerro San Antonio|Colombia|10.3259|-74.8693|America/Bogota|Magdalena
Chibolo|Colombia|10.0250|-74.6228|America/Bogota|Magdalena
Ciénaga|Colombia|11.0070|-74.2476|America/Bogota|Magdalena
Concordia|Colombia|10.2576|-74.8333|America/Bogota|Magdalena
El Banco|Colombia|9.0011|-73.9758|America/Bogota|Magdalena
El Piñon|Colombia|10.4028|-74.8242|America/Bogota|Magdalena
El Retén|Colombia|10.6113|-74.2682|America/Bogota|Magdalena
Fundación|Colombia|10.5207|-74.1850|America/Bogota|Magdalena
Guamal|Colombia|9.1433|-74.2238|America/Bogota|Magdalena
Nueva Granada|Colombia|9.8017|-74.3930|America/Bogota|Magdalena
Pedraza|Colombia|10.1874|-74.9150|America/Bogota|Magdalena
Pijiño del Carmen|Colombia|9.3291|-74.4530|America/Bogota|Magdalena
Pivijay|Colombia|10.4617|-74.6162|America/Bogota|Magdalena
Plato|Colombia|9.7903|-74.7824|America/Bogota|Magdalena
Puebloviejo|Colombia|10.9938|-74.2844|America/Bogota|Magdalena
Remolino|Colombia|10.7020|-74.7160|America/Bogota|Magdalena
Sabanas de San Angel|Colombia|10.0305|-74.2148|America/Bogota|Magdalena
Salamina|Colombia|10.4903|-74.7946|America/Bogota|Magdalena
San Sebastián de Buenavista|Colombia|9.2378|-74.3517|America/Bogota|Magdalena
San Zenón|Colombia|9.2422|-74.5004|America/Bogota|Magdalena
Santa Ana|Colombia|9.3212|-74.5685|America/Bogota|Magdalena
Santa Bárbara de Pinto|Colombia|9.4325|-74.7041|America/Bogota|Magdalena
Sitionuevo|Colombia|10.8897|-74.6308|America/Bogota|Magdalena
Tenerife|Colombia|9.9009|-74.8598|America/Bogota|Magdalena
Zapayán|Colombia|10.1686|-74.7168|America/Bogota|Magdalena
Zona Bananera|Colombia|10.7634|-74.1392|America/Bogota|Magdalena
Acacías|Colombia|3.9870|-73.7580|America/Bogota|Meta
Barranca de Upía|Colombia|4.5696|-72.9668|America/Bogota|Meta
Cabuyaro|Colombia|4.2817|-72.7940|America/Bogota|Meta
Castilla la Nueva|Colombia|3.8272|-73.6883|America/Bogota|Meta
Cubarral|Colombia|3.8267|-74.0767|America/Bogota|Meta
Cumaral|Colombia|4.2708|-73.4867|America/Bogota|Meta
El Calvario|Colombia|4.3534|-73.7115|America/Bogota|Meta
El Castillo|Colombia|3.5636|-73.7949|America/Bogota|Meta
El Dorado|Colombia|3.7392|-73.8349|America/Bogota|Meta
Fuente de Oro|Colombia|3.4626|-73.6216|America/Bogota|Meta
Granada|Colombia|3.5463|-73.7069|America/Bogota|Meta
Guamal|Colombia|3.8804|-73.7657|America/Bogota|Meta
La Macarena|Colombia|2.0070|-74.0732|America/Bogota|Meta
Lejanías|Colombia|3.5276|-74.0233|America/Bogota|Meta
Mapiripán|Colombia|2.8912|-72.1333|America/Bogota|Meta
Mesetas|Colombia|3.3846|-74.0442|America/Bogota|Meta
Puerto Concordia|Colombia|2.6221|-72.7572|America/Bogota|Meta
Puerto Gaitán|Colombia|4.3133|-72.0816|America/Bogota|Meta
Puerto Lleras|Colombia|3.2694|-73.3754|America/Bogota|Meta
Puerto López|Colombia|4.0443|-72.6573|America/Bogota|Meta
Puerto Rico|Colombia|2.7827|-73.1396|America/Bogota|Meta
Restrepo|Colombia|4.2583|-73.5614|America/Bogota|Meta
San Carlos de Guaroa|Colombia|3.7116|-73.2434|America/Bogota|Meta
San Juan de Arama|Colombia|3.3699|-73.8727|America/Bogota|Meta
San Juanito|Colombia|4.4610|-73.6805|America/Bogota|Meta
San Martín|Colombia|3.6964|-73.6996|America/Bogota|Meta
Uribe|Colombia|3.2409|-74.3550|America/Bogota|Meta
Vistahermosa|Colombia|3.1243|-73.7516|America/Bogota|Meta
Albán|Colombia|1.4745|-77.0814|America/Bogota|Nariño
Aldana|Colombia|0.8828|-77.7010|America/Bogota|Nariño
Ancuyá|Colombia|1.2633|-77.5138|America/Bogota|Nariño
Arboleda|Colombia|1.4983|-77.1361|America/Bogota|Nariño
Barbacoas|Colombia|1.6715|-78.1398|America/Bogota|Nariño
Belén|Colombia|1.5937|-77.0373|America/Bogota|Nariño
Buesaco|Colombia|1.3836|-77.1562|America/Bogota|Nariño
Chachagüí|Colombia|1.3873|-77.2693|America/Bogota|Nariño
Colón|Colombia|1.6285|-77.0293|America/Bogota|Nariño
Consaca|Colombia|1.2081|-77.4655|America/Bogota|Nariño
Contadero|Colombia|0.9084|-77.5477|America/Bogota|Nariño
Córdoba|Colombia|0.8536|-77.5182|America/Bogota|Nariño
Cuaspud|Colombia|0.8629|-77.7273|America/Bogota|Nariño
Cumbal|Colombia|0.9087|-77.7914|America/Bogota|Nariño
Cumbitara|Colombia|1.6479|-77.5782|America/Bogota|Nariño
El Charco|Colombia|2.4808|-78.1097|America/Bogota|Nariño
El Peñol|Colombia|1.4537|-77.4402|America/Bogota|Nariño
El Rosario|Colombia|1.7440|-77.3348|America/Bogota|Nariño
El Tablón de Gómez|Colombia|1.4272|-77.0969|America/Bogota|Nariño
El Tambo|Colombia|1.4079|-77.3922|America/Bogota|Nariño
Francisco Pizarro|Colombia|2.1471|-78.5888|America/Bogota|Nariño
Funes|Colombia|1.0008|-77.4492|America/Bogota|Nariño
Guachucal|Colombia|0.9609|-77.7316|America/Bogota|Nariño
Guaitarilla|Colombia|1.1310|-77.5482|America/Bogota|Nariño
Gualmatán|Colombia|0.9199|-77.5674|America/Bogota|Nariño
Iles|Colombia|0.9704|-77.5215|America/Bogota|Nariño
Imués|Colombia|1.0552|-77.4967|America/Bogota|Nariño
Ipiales|Colombia|0.8250|-77.6397|America/Bogota|Nariño
La Cruz|Colombia|1.6022|-76.9713|America/Bogota|Nariño
La Florida|Colombia|1.2985|-77.4061|America/Bogota|Nariño
La Llanada|Colombia|1.4731|-77.5802|America/Bogota|Nariño
La Tola|Colombia|2.3358|-78.2068|America/Bogota|Nariño
La Unión|Colombia|1.6045|-77.1315|America/Bogota|Nariño
Leiva|Colombia|1.9350|-77.3063|America/Bogota|Nariño
Linares|Colombia|1.3508|-77.5234|America/Bogota|Nariño
Los Andes|Colombia|1.4947|-77.5214|America/Bogota|Nariño
Magüi|Colombia|1.7665|-78.1833|America/Bogota|Nariño
Mallama|Colombia|1.1411|-77.8648|America/Bogota|Nariño
Mosquera|Colombia|2.5086|-78.4511|America/Bogota|Nariño
Nariño|Colombia|1.2899|-77.3572|America/Bogota|Nariño
Olaya Herrera|Colombia|2.3481|-78.3257|America/Bogota|Nariño
Ospina|Colombia|1.0595|-77.5655|America/Bogota|Nariño
Policarpa|Colombia|1.6284|-77.4596|America/Bogota|Nariño
Potosí|Colombia|0.8074|-77.5722|America/Bogota|Nariño
Providencia|Colombia|1.2391|-77.5972|America/Bogota|Nariño
Puerres|Colombia|0.8837|-77.5032|America/Bogota|Nariño
Pupiales|Colombia|0.8714|-77.6403|America/Bogota|Nariño
Ricaurte|Colombia|1.2147|-77.9980|America/Bogota|Nariño
Roberto Payán|Colombia|1.6966|-78.2448|America/Bogota|Nariño
Samaniego|Colombia|1.3385|-77.5957|America/Bogota|Nariño
San Andres de Tumaco|Colombia|1.7911|-78.7927|America/Bogota|Nariño
San Bernardo|Colombia|1.5152|-77.0468|America/Bogota|Nariño
San Lorenzo|Colombia|1.5029|-77.2154|America/Bogota|Nariño
San Pablo|Colombia|1.6702|-77.0237|America/Bogota|Nariño
San Pedro de Cartago|Colombia|1.5553|-77.1298|America/Bogota|Nariño
Sandoná|Colombia|1.2863|-77.4692|America/Bogota|Nariño
Santa Bárbara|Colombia|2.4506|-77.9800|America/Bogota|Nariño
Santacruz|Colombia|1.2224|-77.6777|America/Bogota|Nariño
Sapuyes|Colombia|1.0373|-77.6209|America/Bogota|Nariño
Taminango|Colombia|1.5703|-77.2804|America/Bogota|Nariño
Tangua|Colombia|1.0947|-77.3948|America/Bogota|Nariño
Túquerres|Colombia|1.0865|-77.6186|America/Bogota|Nariño
Yacuanquer|Colombia|1.1158|-77.4017|America/Bogota|Nariño
Ábrego|Colombia|8.0820|-73.2214|America/Bogota|Norte de Santander
Arboledas|Colombia|7.6423|-72.7994|America/Bogota|Norte de Santander
Bochalema|Colombia|7.6109|-72.6477|America/Bogota|Norte de Santander
Bucarasica|Colombia|8.0410|-72.8654|America/Bogota|Norte de Santander
Cachirá|Colombia|7.7410|-73.0483|America/Bogota|Norte de Santander
Cácota|Colombia|7.2679|-72.6420|America/Bogota|Norte de Santander
Chinácota|Colombia|7.6073|-72.6011|America/Bogota|Norte de Santander
Chitagá|Colombia|7.1378|-72.6646|America/Bogota|Norte de Santander
Convención|Colombia|8.8224|-73.2285|America/Bogota|Norte de Santander
Cucutilla|Colombia|7.5394|-72.7724|America/Bogota|Norte de Santander
Durania|Colombia|7.7131|-72.6576|America/Bogota|Norte de Santander
El Carmen|Colombia|8.5112|-73.4476|America/Bogota|Norte de Santander
El Tarra|Colombia|8.5751|-73.0961|America/Bogota|Norte de Santander
El Zulia|Colombia|7.9325|-72.6012|America/Bogota|Norte de Santander
Gramalote|Colombia|7.8875|-72.7975|America/Bogota|Norte de Santander
Hacarí|Colombia|8.3210|-73.1458|America/Bogota|Norte de Santander
Herrán|Colombia|7.5061|-72.4833|America/Bogota|Norte de Santander
La Esperanza|Colombia|7.6406|-73.3276|America/Bogota|Norte de Santander
La Playa|Colombia|8.2133|-73.2382|America/Bogota|Norte de Santander
Labateca|Colombia|7.2989|-72.4947|America/Bogota|Norte de Santander
Los Patios|Colombia|7.8379|-72.5037|America/Bogota|Norte de Santander
Lourdes|Colombia|7.9441|-72.8325|America/Bogota|Norte de Santander
Mutiscua|Colombia|7.3006|-72.7467|America/Bogota|Norte de Santander
Ocaña|Colombia|8.2377|-73.3560|America/Bogota|Norte de Santander
Pamplona|Colombia|7.3757|-72.6479|America/Bogota|Norte de Santander
Pamplonita|Colombia|7.4364|-72.6381|America/Bogota|Norte de Santander
Puerto Santander|Colombia|8.3636|-72.4063|America/Bogota|Norte de Santander
Ragonvalia|Colombia|7.5775|-72.4757|America/Bogota|Norte de Santander
Salazar|Colombia|7.7825|-72.8574|America/Bogota|Norte de Santander
San Calixto|Colombia|8.4028|-73.2076|America/Bogota|Norte de Santander
San Cayetano|Colombia|7.8771|-72.6243|America/Bogota|Norte de Santander
Santiago|Colombia|7.8643|-72.7162|America/Bogota|Norte de Santander
Sardinata|Colombia|8.0829|-72.8007|America/Bogota|Norte de Santander
Silos|Colombia|7.2052|-72.7564|America/Bogota|Norte de Santander
Teorama|Colombia|8.7522|-73.1601|America/Bogota|Norte de Santander
Tibú|Colombia|8.6389|-72.7358|America/Bogota|Norte de Santander
Toledo|Colombia|7.3098|-72.4830|America/Bogota|Norte de Santander
Villa Caro|Colombia|7.9143|-72.9714|America/Bogota|Norte de Santander
Villa del Rosario|Colombia|7.8339|-72.4742|America/Bogota|Norte de Santander
Colón|Colombia|1.2314|-76.9653|America/Bogota|Putumayo
Leguízamo|Colombia|-0.1934|-74.7819|America/Bogota|Putumayo
Mocoa|Colombia|1.1528|-76.6521|America/Bogota|Putumayo
Orito|Colombia|0.6682|-76.9347|America/Bogota|Putumayo
Puerto Asís|Colombia|0.5051|-76.4957|America/Bogota|Putumayo
Puerto Caicedo|Colombia|0.6836|-76.6044|America/Bogota|Putumayo
Puerto Guzmán|Colombia|0.9645|-76.4079|America/Bogota|Putumayo
San Francisco|Colombia|1.1116|-76.8399|America/Bogota|Putumayo
San Miguel|Colombia|0.3431|-76.9112|America/Bogota|Putumayo
Santiago|Colombia|1.1484|-77.0045|America/Bogota|Putumayo
Sibundoy|Colombia|1.2296|-76.9024|America/Bogota|Putumayo
Valle del Guamuez|Colombia|0.4258|-76.9056|America/Bogota|Putumayo
Villagarzón|Colombia|0.8966|-76.7279|America/Bogota|Putumayo
Buenavista|Colombia|4.3596|-75.7384|America/Bogota|Quindío
Calarca|Colombia|4.5286|-75.6402|America/Bogota|Quindío
Circasia|Colombia|4.6190|-75.6358|America/Bogota|Quindío
Córdoba|Colombia|4.3911|-75.6868|America/Bogota|Quindío
Filandia|Colombia|4.6743|-75.6582|America/Bogota|Quindío
Génova|Colombia|4.2078|-75.7893|America/Bogota|Quindío
La Tebaida|Colombia|4.4524|-75.7869|America/Bogota|Quindío
Montenegro|Colombia|4.5659|-75.7499|America/Bogota|Quindío
Pijao|Colombia|4.3340|-75.7042|America/Bogota|Quindío
Quimbaya|Colombia|4.6241|-75.7627|America/Bogota|Quindío
Salento|Colombia|4.6376|-75.5700|America/Bogota|Quindío
Apía|Colombia|5.1069|-75.9424|America/Bogota|Risaralda
Balboa|Colombia|4.9491|-75.9575|America/Bogota|Risaralda
Belén de Umbría|Colombia|5.2020|-75.8675|America/Bogota|Risaralda
Dosquebradas|Colombia|4.8366|-75.6693|America/Bogota|Risaralda
Guática|Colombia|5.3156|-75.7978|America/Bogota|Risaralda
La Celia|Colombia|5.0000|-76.0048|America/Bogota|Risaralda
La Virginia|Colombia|4.9001|-75.8828|America/Bogota|Risaralda
Marsella|Colombia|4.9370|-75.7379|America/Bogota|Risaralda
Mistrató|Colombia|5.4182|-75.9474|America/Bogota|Risaralda
Pueblo Rico|Colombia|5.2221|-76.0304|America/Bogota|Risaralda
Quinchía|Colombia|5.3395|-75.7296|America/Bogota|Risaralda
Santa Rosa de Cabal|Colombia|4.8689|-75.6219|America/Bogota|Risaralda
Santuario|Colombia|5.0730|-75.9634|America/Bogota|Risaralda
Providencia|Colombia|13.3817|-81.3689|America/Bogota|San Andrés y Providencia
Aguada|Colombia|6.1623|-73.5221|America/Bogota|Santander
Albania|Colombia|5.7589|-73.9138|America/Bogota|Santander
Aratoca|Colombia|6.6943|-73.0187|America/Bogota|Santander
Barbosa|Colombia|5.9317|-73.6151|America/Bogota|Santander
Barichara|Colombia|6.6357|-73.2228|America/Bogota|Santander
Betulia|Colombia|6.9007|-73.2835|America/Bogota|Santander
Bolívar|Colombia|5.9893|-73.7706|America/Bogota|Santander
Cabrera|Colombia|6.5928|-73.2465|America/Bogota|Santander
California|Colombia|7.3478|-72.9458|America/Bogota|Santander
Capitanejo|Colombia|6.5288|-72.6959|America/Bogota|Santander
Carcasí|Colombia|6.6271|-72.6262|America/Bogota|Santander
Cepitá|Colombia|6.7543|-72.9744|America/Bogota|Santander
Cerrito|Colombia|6.8431|-72.6940|America/Bogota|Santander
Charalá|Colombia|6.2858|-73.1472|America/Bogota|Santander
Charta|Colombia|7.2802|-72.9678|America/Bogota|Santander
Chima|Colombia|6.3443|-73.3739|America/Bogota|Santander
Chipatá|Colombia|6.0620|-73.6372|America/Bogota|Santander
Cimitarra|Colombia|6.3142|-73.9497|America/Bogota|Santander
Concepción|Colombia|6.7662|-72.6940|America/Bogota|Santander
Confines|Colombia|6.3563|-73.2413|America/Bogota|Santander
Contratación|Colombia|6.2900|-73.4735|America/Bogota|Santander
Coromoro|Colombia|6.2946|-73.0402|America/Bogota|Santander
Curití|Colombia|6.6052|-73.0681|America/Bogota|Santander
El Carmen de Chucurí|Colombia|6.6974|-73.5112|America/Bogota|Santander
El Guacamayo|Colombia|6.2452|-73.4965|America/Bogota|Santander
El Peñón|Colombia|6.0549|-73.8152|America/Bogota|Santander
El Playón|Colombia|7.4713|-73.2031|America/Bogota|Santander
Encino|Colombia|6.1373|-73.0985|America/Bogota|Santander
Enciso|Colombia|6.6681|-72.6999|America/Bogota|Santander
Florián|Colombia|5.8049|-73.9703|America/Bogota|Santander
Floridablanca|Colombia|7.0622|-73.0864|America/Bogota|Santander
Galán|Colombia|6.6378|-73.2888|America/Bogota|Santander
Gambita|Colombia|5.9460|-73.3444|America/Bogota|Santander
Girón|Colombia|7.0682|-73.1698|America/Bogota|Santander
Guaca|Colombia|6.8762|-72.8559|America/Bogota|Santander
Guadalupe|Colombia|6.2464|-73.4183|America/Bogota|Santander
Guapotá|Colombia|6.3080|-73.3202|America/Bogota|Santander
Guavatá|Colombia|5.9550|-73.7002|America/Bogota|Santander
Güepsa|Colombia|6.0251|-73.5731|America/Bogota|Santander
Hato|Colombia|6.5430|-73.3083|America/Bogota|Santander
Jesús María|Colombia|5.8772|-73.7810|America/Bogota|Santander
Jordán|Colombia|6.7330|-73.0959|America/Bogota|Santander
La Belleza|Colombia|5.8637|-73.9617|America/Bogota|Santander
La Paz|Colombia|6.1785|-73.5895|America/Bogota|Santander
Landázuri|Colombia|6.2183|-73.8112|America/Bogota|Santander
Lebríja|Colombia|7.1132|-73.2178|America/Bogota|Santander
Los Santos|Colombia|6.7534|-73.1047|America/Bogota|Santander
Macaravita|Colombia|6.5057|-72.5930|America/Bogota|Santander
Málaga|Colombia|6.6990|-72.7323|America/Bogota|Santander
Matanza|Colombia|7.3223|-73.0152|America/Bogota|Santander
Mogotes|Colombia|6.4756|-72.9705|America/Bogota|Santander
Molagavita|Colombia|6.6731|-72.8088|America/Bogota|Santander
Ocamonte|Colombia|6.3400|-73.1221|America/Bogota|Santander
Oiba|Colombia|6.2639|-73.2988|America/Bogota|Santander
Onzaga|Colombia|6.3443|-72.8173|America/Bogota|Santander
Palmar|Colombia|6.5377|-73.2923|America/Bogota|Santander
Palmas del Socorro|Colombia|6.4076|-73.2882|America/Bogota|Santander
Páramo|Colombia|6.4164|-73.1700|America/Bogota|Santander
Piedecuesta|Colombia|6.9879|-73.0495|America/Bogota|Santander
Pinchote|Colombia|6.5323|-73.1731|America/Bogota|Santander
Puente Nacional|Colombia|5.8774|-73.6781|America/Bogota|Santander
Puerto Parra|Colombia|6.6515|-74.0573|America/Bogota|Santander
Puerto Wilches|Colombia|7.3483|-73.8960|America/Bogota|Santander
Rionegro|Colombia|7.2646|-73.1501|America/Bogota|Santander
Sabana de Torres|Colombia|7.3915|-73.4957|America/Bogota|Santander
San Andrés|Colombia|6.8115|-72.8493|America/Bogota|Santander
San Benito|Colombia|6.1327|-73.4907|America/Bogota|Santander
San Gil|Colombia|6.5446|-73.1387|America/Bogota|Santander
San Joaquín|Colombia|6.4300|-72.8677|America/Bogota|Santander
San José de Miranda|Colombia|6.6587|-72.7334|America/Bogota|Santander
San Miguel|Colombia|6.5758|-72.6459|America/Bogota|Santander
San Vicente de Chucurí|Colombia|6.8810|-73.4098|America/Bogota|Santander
Santa Bárbara|Colombia|6.9902|-72.9070|America/Bogota|Santander
Santa Helena del Opón|Colombia|6.3400|-73.6170|America/Bogota|Santander
Simacota|Colombia|6.4429|-73.3369|America/Bogota|Santander
Socorro|Colombia|6.4684|-73.2602|America/Bogota|Santander
Suaita|Colombia|6.1014|-73.4404|America/Bogota|Santander
Sucre|Colombia|5.9183|-73.7911|America/Bogota|Santander
Suratá|Colombia|7.3663|-72.9836|America/Bogota|Santander
Tona|Colombia|7.2022|-72.9650|America/Bogota|Santander
Valle de San José|Colombia|6.4475|-73.1436|America/Bogota|Santander
Vélez|Colombia|6.0133|-73.6735|America/Bogota|Santander
Vetas|Colombia|7.3091|-72.8712|America/Bogota|Santander
Villanueva|Colombia|6.6717|-73.1742|America/Bogota|Santander
Zapatoca|Colombia|6.8153|-73.2677|America/Bogota|Santander
Buenavista|Colombia|9.3194|-74.9736|America/Bogota|Sucre
Caimito|Colombia|8.7883|-75.1358|America/Bogota|Sucre
Chalán|Colombia|9.5477|-75.3113|America/Bogota|Sucre
Coloso|Colombia|9.4948|-75.3527|America/Bogota|Sucre
Corozal|Colombia|9.3185|-75.2933|America/Bogota|Sucre
Coveñas|Colombia|9.4025|-75.6803|America/Bogota|Sucre
El Roble|Colombia|9.1019|-75.1951|America/Bogota|Sucre
Galeras|Colombia|9.1609|-75.0481|America/Bogota|Sucre
Guaranda|Colombia|8.4675|-74.5362|America/Bogota|Sucre
La Unión|Colombia|8.8497|-75.2794|America/Bogota|Sucre
Los Palmitos|Colombia|9.3790|-75.2677|America/Bogota|Sucre
Majagual|Colombia|8.5412|-74.6294|America/Bogota|Sucre
Morroa|Colombia|9.3335|-75.3054|America/Bogota|Sucre
Ovejas|Colombia|9.5272|-75.2287|America/Bogota|Sucre
Palmito|Colombia|9.3319|-75.5417|America/Bogota|Sucre
Sampués|Colombia|9.1836|-75.3817|America/Bogota|Sucre
San Benito Abad|Colombia|8.9290|-75.0271|America/Bogota|Sucre
San Juan de Betulia|Colombia|9.2735|-75.2410|America/Bogota|Sucre
San Luis de Sincé|Colombia|9.2439|-75.1467|America/Bogota|Sucre
San Marcos|Colombia|8.6597|-75.1281|America/Bogota|Sucre
San Onofre|Colombia|9.7359|-75.5263|America/Bogota|Sucre
San Pedro|Colombia|9.3956|-75.0648|America/Bogota|Sucre
Santiago de Tolú|Colombia|9.5239|-75.5814|America/Bogota|Sucre
Sucre|Colombia|8.8114|-74.7208|America/Bogota|Sucre
Tolú Viejo|Colombia|9.4508|-75.4386|America/Bogota|Sucre
Alpujarra|Colombia|3.3918|-74.9334|America/Bogota|Tolima
Alvarado|Colombia|4.5683|-74.9523|America/Bogota|Tolima
Ambalema|Colombia|4.7840|-74.7627|America/Bogota|Tolima
Anzoátegui|Colombia|4.6309|-75.0946|America/Bogota|Tolima
Armero|Colombia|5.0310|-74.8868|America/Bogota|Tolima
Ataco|Colombia|3.5915|-75.3818|America/Bogota|Tolima
Cajamarca|Colombia|4.4167|-75.5000|America/Bogota|Tolima
Carmen de Apicalá|Colombia|4.1472|-74.7201|America/Bogota|Tolima
Casabianca|Colombia|5.0796|-75.1206|America/Bogota|Tolima
Chaparral|Colombia|3.7241|-75.4839|America/Bogota|Tolima
Coello|Colombia|4.2891|-74.8983|America/Bogota|Tolima
Coyaima|Colombia|3.7994|-75.1947|America/Bogota|Tolima
Cunday|Colombia|4.0600|-74.6921|America/Bogota|Tolima
Dolores|Colombia|3.5391|-74.8975|America/Bogota|Tolima
Espinal|Colombia|4.1492|-74.8843|America/Bogota|Tolima
Falan|Colombia|5.1238|-74.9518|America/Bogota|Tolima
Flandes|Colombia|4.2500|-74.8333|America/Bogota|Tolima
Fresno|Colombia|5.1526|-75.0362|America/Bogota|Tolima
Guamo|Colombia|4.0308|-74.9701|America/Bogota|Tolima
Herveo|Colombia|5.0800|-75.1756|America/Bogota|Tolima
Honda|Colombia|5.2086|-74.7358|America/Bogota|Tolima
Icononzo|Colombia|4.1770|-74.5325|America/Bogota|Tolima
Lérida|Colombia|4.8624|-74.9098|America/Bogota|Tolima
Líbano|Colombia|4.9218|-75.0623|America/Bogota|Tolima
Melgar|Colombia|4.2047|-74.6407|America/Bogota|Tolima
Municipio de San Sebastián de Mariquita|Colombia|5.1989|-74.8929|America/Bogota|Tolima
Murillo|Colombia|4.8739|-75.1715|America/Bogota|Tolima
Natagaima|Colombia|3.6206|-75.0941|America/Bogota|Tolima
Ortega|Colombia|3.9343|-75.2199|America/Bogota|Tolima
Palocabildo|Colombia|5.1170|-75.0173|America/Bogota|Tolima
Piedras|Colombia|4.5426|-74.8782|America/Bogota|Tolima
Planadas|Colombia|3.1970|-75.6451|America/Bogota|Tolima
Prado|Colombia|3.7512|-74.9300|America/Bogota|Tolima
Purificación|Colombia|3.8587|-74.9313|America/Bogota|Tolima
Rioblanco|Colombia|3.5297|-75.6453|America/Bogota|Tolima
Roncesvalles|Colombia|4.0108|-75.6049|America/Bogota|Tolima
Rovira|Colombia|4.2392|-75.2402|America/Bogota|Tolima
Saldaña|Colombia|3.9292|-75.0152|America/Bogota|Tolima
San Antonio|Colombia|3.9142|-75.4801|America/Bogota|Tolima
San Luis|Colombia|4.1326|-75.0950|America/Bogota|Tolima
Santa Isabel|Colombia|4.7142|-75.0980|America/Bogota|Tolima
Suárez|Colombia|4.0491|-74.8320|America/Bogota|Tolima
Valle de San Juan|Colombia|4.1987|-75.1173|America/Bogota|Tolima
Venadillo|Colombia|4.7193|-74.9292|America/Bogota|Tolima
Villahermosa|Colombia|5.0307|-75.1161|America/Bogota|Tolima
Villarrica|Colombia|3.9350|-74.6004|America/Bogota|Tolima
Alcalá|Colombia|4.6747|-75.7819|America/Bogota|Valle del Cauca
Andalucía|Colombia|4.1698|-76.1672|America/Bogota|Valle del Cauca
Ansermanuevo|Colombia|4.7966|-75.9946|America/Bogota|Valle del Cauca
Argelia|Colombia|4.7269|-76.1210|America/Bogota|Valle del Cauca
Bolívar|Colombia|4.3384|-76.1844|America/Bogota|Valle del Cauca
Bugalagrande|Colombia|4.2113|-76.1568|America/Bogota|Valle del Cauca
Caicedonia|Colombia|4.3327|-75.8265|America/Bogota|Valle del Cauca
Calima|Colombia|3.9167|-76.5000|America/Bogota|Valle del Cauca
Candelaria|Colombia|3.4081|-76.3480|America/Bogota|Valle del Cauca
Cartago|Colombia|4.7454|-75.9125|America/Bogota|Valle del Cauca
Dagua|Colombia|3.6572|-76.6890|America/Bogota|Valle del Cauca
El Águila|Colombia|4.9079|-76.0421|America/Bogota|Valle del Cauca
El Cairo|Colombia|4.7489|-76.2444|America/Bogota|Valle del Cauca
El Cerrito|Colombia|3.6853|-76.3120|America/Bogota|Valle del Cauca
El Dovio|Colombia|4.5080|-76.2364|America/Bogota|Valle del Cauca
Florida|Colombia|3.3240|-76.2344|America/Bogota|Valle del Cauca
Ginebra|Colombia|3.7255|-76.2669|America/Bogota|Valle del Cauca
Guacarí|Colombia|3.7639|-76.3320|America/Bogota|Valle del Cauca
Guadalajara de Buga|Colombia|3.9010|-76.2983|America/Bogota|Valle del Cauca
Jamundí|Colombia|3.2618|-76.5402|America/Bogota|Valle del Cauca
La Cumbre|Colombia|3.6506|-76.5695|America/Bogota|Valle del Cauca
La Unión|Colombia|4.5331|-76.1034|America/Bogota|Valle del Cauca
La Victoria|Colombia|4.4762|-75.9812|America/Bogota|Valle del Cauca
Obando|Colombia|4.5746|-75.9735|America/Bogota|Valle del Cauca
Pradera|Colombia|3.4197|-76.2419|America/Bogota|Valle del Cauca
Restrepo|Colombia|3.8223|-76.5225|America/Bogota|Valle del Cauca
Riofrío|Colombia|4.1575|-76.2884|America/Bogota|Valle del Cauca
Roldanillo|Colombia|4.4137|-76.1526|America/Bogota|Valle del Cauca
San Pedro|Colombia|3.9994|-76.2612|America/Bogota|Valle del Cauca
Sevilla|Colombia|4.2655|-75.9315|America/Bogota|Valle del Cauca
Toro|Colombia|4.6101|-76.0784|America/Bogota|Valle del Cauca
Trujillo|Colombia|4.2130|-76.3190|America/Bogota|Valle del Cauca
Tuluá|Colombia|4.0848|-76.1955|America/Bogota|Valle del Cauca
Ulloa|Colombia|4.7030|-75.7377|America/Bogota|Valle del Cauca
Versalles|Colombia|4.5747|-76.1988|America/Bogota|Valle del Cauca
Vijes|Colombia|3.6987|-76.4420|America/Bogota|Valle del Cauca
Yotoco|Colombia|3.8601|-76.3830|America/Bogota|Valle del Cauca
Yumbo|Colombia|3.5824|-76.4915|America/Bogota|Valle del Cauca
Zarzal|Colombia|4.3958|-76.0711|America/Bogota|Valle del Cauca
Caruru|Colombia|1.0140|-71.2962|America/Bogota|Vaupés
Mitú|Colombia|1.2574|-70.2355|America/Bogota|Vaupés
Pacoa|Colombia|0.1564|-70.8927|America/Bogota|Vaupés
Papunaua|Colombia|1.6833|-70.7097|America/Bogota|Vaupés
Taraira|Colombia|-0.7483|-69.8966|America/Bogota|Vaupés
Yavaraté|Colombia|0.8283|-69.6296|America/Bogota|Vaupés
Cumaribo|Colombia|4.4455|-69.7990|America/Bogota|Vichada
La Primavera|Colombia|5.4906|-70.4092|America/Bogota|Vichada
Puerto Carreño|Colombia|6.1904|-67.4839|America/Bogota|Vichada
Santa Rosalía|Colombia|5.0217|-70.6599|America/Bogota|Vichada
Lima|Perú|-12.0464|-77.0428|America/Lima
Arequipa|Perú|-16.4090|-71.5375|America/Lima
Cusco|Perú|-13.5320|-71.9675|America/Lima
Trujillo|Perú|-8.1091|-79.0215|America/Lima
Piura|Perú|-5.1945|-80.6328|America/Lima
Caracas|Venezuela|10.4806|-66.9036|America/Caracas
Maracaibo|Venezuela|10.6427|-71.6125|America/Caracas
Valencia|Venezuela|10.1620|-68.0077|America/Caracas
Barquisimeto|Venezuela|10.0678|-69.3474|America/Caracas
Quito|Ecuador|-0.1807|-78.4678|America/Guayaquil
Guayaquil|Ecuador|-2.1709|-79.9224|America/Guayaquil
Cuenca|Ecuador|-2.9001|-79.0059|America/Guayaquil
La Paz|Bolivia|-16.4897|-68.1193|America/La_Paz
Santa Cruz de la Sierra|Bolivia|-17.8146|-63.1561|America/La_Paz
Cochabamba|Bolivia|-17.4139|-66.1653|America/La_Paz
Sucre|Bolivia|-19.0196|-65.2619|America/La_Paz
Asunción|Paraguay|-25.2637|-57.5759|America/Asuncion
Montevideo|Uruguay|-34.9011|-56.1645|America/Montevideo
Santa Fe|Argentina|-31.6333|-60.7000|America/Argentina/Cordoba
Paraná|Argentina|-31.7319|-60.5238|America/Argentina/Cordoba
Corrientes|Argentina|-27.4692|-58.8306|America/Argentina/Cordoba
Resistencia|Argentina|-27.4514|-58.9867|America/Argentina/Cordoba
Posadas|Argentina|-27.3671|-55.8961|America/Argentina/Cordoba
Formosa|Argentina|-26.1775|-58.1781|America/Argentina/Cordoba
Santiago del Estero|Argentina|-27.7834|-64.2642|America/Argentina/Cordoba
San Salvador de Jujuy|Argentina|-24.1858|-65.2995|America/Argentina/Jujuy
San Fernando del Valle de Catamarca|Argentina|-28.4696|-65.7852|America/Argentina/Catamarca
La Rioja|Argentina|-29.4131|-66.8558|America/Argentina/La_Rioja
San Juan|Argentina|-31.5375|-68.5364|America/Argentina/San_Juan
San Luis|Argentina|-33.2950|-66.3356|America/Argentina/San_Luis
Santa Rosa|Argentina|-36.6167|-64.2833|America/Argentina/Salta
Bahía Blanca|Argentina|-38.7196|-62.2724|America/Argentina/Buenos_Aires
Tandil|Argentina|-37.3217|-59.1332|America/Argentina/Buenos_Aires
Río Cuarto|Argentina|-33.1232|-64.3493|America/Argentina/Cordoba
Villa María|Argentina|-32.4075|-63.2402|America/Argentina/Cordoba
San Carlos de Bariloche|Argentina|-41.1335|-71.3103|America/Argentina/Salta
Viedma|Argentina|-40.8135|-62.9967|America/Argentina/Salta
General Roca|Argentina|-39.0333|-67.5833|America/Argentina/Salta
Rawson|Argentina|-43.3002|-65.1023|America/Argentina/Rio_Gallegos
Trelew|Argentina|-43.2490|-65.3051|America/Argentina/Rio_Gallegos
Puerto Madryn|Argentina|-42.7692|-65.0385|America/Argentina/Rio_Gallegos
Comodoro Rivadavia|Argentina|-45.8641|-67.4966|America/Argentina/Rio_Gallegos
Río Gallegos|Argentina|-51.6230|-69.2168|America/Argentina/Rio_Gallegos
El Calafate|Argentina|-50.3379|-72.2648|America/Argentina/Rio_Gallegos
Ushuaia|Argentina|-54.8019|-68.3030|America/Argentina/Ushuaia
Río Grande|Argentina|-53.7877|-67.7095|America/Argentina/Ushuaia
San Nicolás de los Arroyos|Argentina|-33.3342|-60.2108|America/Argentina/Buenos_Aires
Quilmes|Argentina|-34.7206|-58.2546|America/Argentina/Buenos_Aires
Lomas de Zamora|Argentina|-34.7609|-58.4064|America/Argentina/Buenos_Aires
Morón|Argentina|-34.6534|-58.6198|America/Argentina/Buenos_Aires
San Isidro|Argentina|-34.4708|-58.5286|America/Argentina/Buenos_Aires
Pergamino|Argentina|-33.8895|-60.5736|America/Argentina/Buenos_Aires
Junín|Argentina|-34.5850|-60.9589|America/Argentina/Buenos_Aires
Olavarría|Argentina|-36.8927|-60.3225|America/Argentina/Buenos_Aires
Necochea|Argentina|-38.5545|-58.7396|America/Argentina/Buenos_Aires
Concordia|Argentina|-31.3929|-58.0209|America/Argentina/Cordoba
Gualeguaychú|Argentina|-33.0094|-58.5172|America/Argentina/Cordoba
Rafaela|Argentina|-31.2503|-61.4867|America/Argentina/Cordoba
San Rafael|Argentina|-34.6177|-68.3301|America/Argentina/Mendoza
Oberá|Argentina|-27.4871|-55.1199|America/Argentina/Cordoba
Puerto Iguazú|Argentina|-25.5991|-54.5736|America/Argentina/Cordoba
Arica|Chile|-18.4783|-70.3126|America/Santiago
Iquique|Chile|-20.2307|-70.1357|America/Santiago
Calama|Chile|-22.4544|-68.9294|America/Santiago
Copiapó|Chile|-27.3668|-70.3323|America/Santiago
Coquimbo|Chile|-29.9533|-71.3436|America/Santiago
Viña del Mar|Chile|-33.0245|-71.5518|America/Santiago
Puente Alto|Chile|-33.6117|-70.5758|America/Santiago
San Antonio|Chile|-33.5933|-71.6217|America/Santiago
Rancagua|Chile|-34.1708|-70.7444|America/Santiago
Talca|Chile|-35.4264|-71.6554|America/Santiago
Chillán|Chile|-36.6066|-72.1034|America/Santiago
Los Ángeles|Chile|-37.4697|-72.3537|America/Santiago
Valdivia|Chile|-39.8142|-73.2459|America/Santiago
Osorno|Chile|-40.5739|-73.1336|America/Santiago
Puerto Montt|Chile|-41.4693|-72.9424|America/Santiago
Coyhaique|Chile|-45.5712|-72.0685|America/Santiago
Punta Arenas|Chile|-53.1638|-70.9171|America/Punta_Arenas
Hanga Roa (Isla de Pascua)|Chile|-27.1500|-109.4333|Pacific/Easter
Callao|Perú|-12.0566|-77.1181|America/Lima
Chiclayo|Perú|-6.7714|-79.8409|America/Lima
Iquitos|Perú|-3.7437|-73.2516|America/Lima
Huancayo|Perú|-12.0651|-75.2049|America/Lima
Tacna|Perú|-18.0066|-70.2463|America/Lima
Puno|Perú|-15.8402|-70.0219|America/Lima
Juliaca|Perú|-15.5000|-70.1333|America/Lima
Ica|Perú|-14.0678|-75.7286|America/Lima
Cajamarca|Perú|-7.1638|-78.5003|America/Lima
Ayacucho|Perú|-13.1588|-74.2236|America/Lima
Huánuco|Perú|-9.9306|-76.2422|America/Lima
Pucallpa|Perú|-8.3791|-74.5539|America/Lima
Chimbote|Perú|-9.0745|-78.5936|America/Lima
Tumbes|Perú|-3.5669|-80.4515|America/Lima
Puerto Maldonado|Perú|-12.5933|-69.1891|America/Lima
Huaraz|Perú|-9.5278|-77.5278|America/Lima
Moquegua|Perú|-17.1956|-70.9353|America/Lima
Tarapoto|Perú|-6.4882|-76.3605|America/Lima
Chachapoyas|Perú|-6.2317|-77.8690|America/Lima
Maracay|Venezuela|10.2469|-67.5958|America/Caracas
Ciudad Guayana|Venezuela|8.3533|-62.6528|America/Caracas
Barcelona|Venezuela|10.1363|-64.6862|America/Caracas
Puerto La Cruz|Venezuela|10.2133|-64.6328|America/Caracas
Maturín|Venezuela|9.7457|-63.1832|America/Caracas
Cumaná|Venezuela|10.4635|-64.1775|America/Caracas
Mérida|Venezuela|8.5897|-71.1561|America/Caracas
San Cristóbal|Venezuela|7.7669|-72.2250|America/Caracas
Ciudad Bolívar|Venezuela|8.1292|-63.5409|America/Caracas
Barinas|Venezuela|8.6226|-70.2075|America/Caracas
Cabimas|Venezuela|10.4017|-71.4461|America/Caracas
Coro|Venezuela|11.4045|-69.6734|America/Caracas
Los Teques|Venezuela|10.3442|-67.0433|America/Caracas
Valera|Venezuela|9.3178|-70.6036|America/Caracas
Porlamar|Venezuela|10.9577|-63.8697|America/Caracas
Acarigua|Venezuela|9.5545|-69.1956|America/Caracas
San Fernando de Apure|Venezuela|7.8878|-67.4724|America/Caracas
Puerto Ayacucho|Venezuela|5.6639|-67.6236|America/Caracas
Santo Domingo de los Tsáchilas|Ecuador|-0.2530|-79.1754|America/Guayaquil
Machala|Ecuador|-3.2581|-79.9554|America/Guayaquil
Manta|Ecuador|-0.9677|-80.7089|America/Guayaquil
Portoviejo|Ecuador|-1.0546|-80.4545|America/Guayaquil
Ambato|Ecuador|-1.2491|-78.6168|America/Guayaquil
Riobamba|Ecuador|-1.6636|-78.6546|America/Guayaquil
Loja|Ecuador|-3.9931|-79.2042|America/Guayaquil
Esmeraldas|Ecuador|0.9592|-79.6539|America/Guayaquil
Ibarra|Ecuador|0.3517|-78.1223|America/Guayaquil
Latacunga|Ecuador|-0.9352|-78.6155|America/Guayaquil
Quevedo|Ecuador|-1.0286|-79.4635|America/Guayaquil
Milagro|Ecuador|-2.1347|-79.5874|America/Guayaquil
Babahoyo|Ecuador|-1.8022|-79.5344|America/Guayaquil
Tulcán|Ecuador|0.8119|-77.7173|America/Guayaquil
Nueva Loja|Ecuador|0.0847|-76.8828|America/Guayaquil
Puyo|Ecuador|-1.4924|-77.9993|America/Guayaquil
Puerto Ayora (Galápagos)|Ecuador|-0.7432|-90.3157|Pacific/Galapagos
El Alto|Bolivia|-16.5000|-68.1500|America/La_Paz
Oruro|Bolivia|-17.9833|-67.1250|America/La_Paz
Potosí|Bolivia|-19.5836|-65.7531|America/La_Paz
Tarija|Bolivia|-21.5355|-64.7296|America/La_Paz
Trinidad|Bolivia|-14.8333|-64.9000|America/La_Paz
Cobija|Bolivia|-11.0267|-68.7692|America/La_Paz
Montero|Bolivia|-17.3422|-63.2558|America/La_Paz
Riberalta|Bolivia|-11.0083|-66.0714|America/La_Paz
Yacuiba|Bolivia|-22.0153|-63.6775|America/La_Paz
Ciudad del Este|Paraguay|-25.5097|-54.6111|America/Asuncion
Encarnación|Paraguay|-27.3306|-55.8667|America/Asuncion
San Lorenzo|Paraguay|-25.3397|-57.5089|America/Asuncion
Luque|Paraguay|-25.2700|-57.4872|America/Asuncion
Capiatá|Paraguay|-25.3552|-57.4454|America/Asuncion
Lambaré|Paraguay|-25.3468|-57.6065|America/Asuncion
Fernando de la Mora|Paraguay|-25.3200|-57.5400|America/Asuncion
Pedro Juan Caballero|Paraguay|-22.5472|-55.7333|America/Asuncion
Concepción|Paraguay|-23.4064|-57.4344|America/Asuncion
Coronel Oviedo|Paraguay|-25.4500|-56.4400|America/Asuncion
Villarrica|Paraguay|-25.7500|-56.4333|America/Asuncion
Caaguazú|Paraguay|-25.4667|-56.0167|America/Asuncion
Pilar|Paraguay|-26.8667|-58.3000|America/Asuncion
Salto|Uruguay|-31.3833|-57.9667|America/Montevideo
Paysandú|Uruguay|-32.3214|-58.0756|America/Montevideo
Las Piedras|Uruguay|-34.7302|-56.2192|America/Montevideo
Rivera|Uruguay|-30.9053|-55.5508|America/Montevideo
Maldonado|Uruguay|-34.9000|-54.9500|America/Montevideo
Punta del Este|Uruguay|-34.9620|-54.9450|America/Montevideo
Tacuarembó|Uruguay|-31.7333|-55.9833|America/Montevideo
Melo|Uruguay|-32.3667|-54.1833|America/Montevideo
Mercedes|Uruguay|-33.2524|-58.0305|America/Montevideo
Artigas|Uruguay|-30.4000|-56.4667|America/Montevideo
Minas|Uruguay|-34.3759|-55.2377|America/Montevideo
Colonia del Sacramento|Uruguay|-34.4626|-57.8400|America/Montevideo
San José de Mayo|Uruguay|-34.3375|-56.7136|America/Montevideo
Durazno|Uruguay|-33.3806|-56.5236|America/Montevideo
Florida|Uruguay|-34.0956|-56.2142|America/Montevideo
Treinta y Tres|Uruguay|-33.2333|-54.3833|America/Montevideo
Rocha|Uruguay|-34.4833|-54.3333|America/Montevideo
Fray Bentos|Uruguay|-33.1165|-58.3107|America/Montevideo
Canelones|Uruguay|-34.5228|-56.2778|America/Montevideo
Salvador|Brasil|-12.9714|-38.5014|America/Bahia
Fortaleza|Brasil|-3.7319|-38.5267|America/Fortaleza
Belo Horizonte|Brasil|-19.9167|-43.9345|America/Sao_Paulo
Manaos|Brasil|-3.1190|-60.0217|America/Manaus
Curitiba|Brasil|-25.4284|-49.2733|America/Sao_Paulo
Recife|Brasil|-8.0476|-34.8770|America/Recife
Porto Alegre|Brasil|-30.0346|-51.2177|America/Sao_Paulo
Belém|Brasil|-1.4558|-48.4902|America/Belem
Goiânia|Brasil|-16.6869|-49.2648|America/Sao_Paulo
Campinas|Brasil|-22.9099|-47.0626|America/Sao_Paulo
São Luís|Brasil|-2.5307|-44.3068|America/Fortaleza
Maceió|Brasil|-9.6658|-35.7353|America/Maceio
Natal|Brasil|-5.7945|-35.2110|America/Fortaleza
Teresina|Brasil|-5.0892|-42.8019|America/Fortaleza
João Pessoa|Brasil|-7.1195|-34.8450|America/Fortaleza
Campo Grande|Brasil|-20.4697|-54.6201|America/Campo_Grande
Cuiabá|Brasil|-15.6014|-56.0979|America/Cuiaba
Florianópolis|Brasil|-27.5954|-48.5480|America/Sao_Paulo
Aracaju|Brasil|-10.9472|-37.0731|America/Maceio
Vitória|Brasil|-20.3155|-40.3128|America/Sao_Paulo
Porto Velho|Brasil|-8.7612|-63.9004|America/Porto_Velho
Macapá|Brasil|0.0349|-51.0694|America/Belem
Rio Branco|Brasil|-9.9754|-67.8249|America/Rio_Branco
Boa Vista|Brasil|2.8235|-60.6758|America/Boa_Vista
Palmas|Brasil|-10.1844|-48.3336|America/Araguaina
Santos|Brasil|-23.9608|-46.3336|America/Sao_Paulo
Ribeirão Preto|Brasil|-21.1704|-47.8103|America/Sao_Paulo
Sorocaba|Brasil|-23.5015|-47.4526|America/Sao_Paulo
Londrina|Brasil|-23.3045|-51.1696|America/Sao_Paulo
Joinville|Brasil|-26.3045|-48.8487|America/Sao_Paulo
Foz do Iguaçu|Brasil|-25.5163|-54.5854|America/Sao_Paulo
Santarém|Brasil|-2.4385|-54.6996|America/Santarem
Uberlândia|Brasil|-18.9186|-48.2772|America/Sao_Paulo
Juiz de Fora|Brasil|-21.7642|-43.3496|America/Sao_Paulo
Niterói|Brasil|-22.8832|-43.1034|America/Sao_Paulo
Pelotas|Brasil|-31.7654|-52.3376|America/Sao_Paulo
Caxias do Sul|Brasil|-29.1678|-51.1794|America/Sao_Paulo
Feira de Santana|Brasil|-12.2664|-38.9663|America/Bahia
Georgetown|Guyana|6.8013|-58.1551|America/Guyana
Paramaribo|Surinam|5.8520|-55.2038|America/Paramaribo
Cayena|Guayana Francesa|4.9224|-52.3135|America/Cayenne
La Habana|Cuba|23.1136|-82.3666|America/Havana
Santiago de Cuba|Cuba|20.0247|-75.8219|America/Havana
Santo Domingo|República Dominicana|18.4861|-69.9312|America/Santo_Domingo
Santiago de los Caballeros|República Dominicana|19.4517|-70.6970|America/Santo_Domingo
San Juan|Puerto Rico|18.4655|-66.1057|America/Puerto_Rico
Ciudad de Guatemala|Guatemala|14.6349|-90.5069|America/Guatemala
San Salvador|El Salvador|13.6929|-89.2182|America/El_Salvador
Tegucigalpa|Honduras|14.0723|-87.1921|America/Tegucigalpa
San Pedro Sula|Honduras|15.5050|-88.0250|America/Tegucigalpa
Managua|Nicaragua|12.1150|-86.2362|America/Managua
San José|Costa Rica|9.9281|-84.0907|America/Costa_Rica
Ciudad de Panamá|Panamá|8.9824|-79.5199|America/Panama
Malabo|Guinea Ecuatorial|3.7504|8.7371|Africa/Malabo
Nueva York|Estados Unidos|40.7128|-74.0060|America/New_York
Los Ángeles|Estados Unidos|34.0522|-118.2437|America/Los_Angeles
Chicago|Estados Unidos|41.8781|-87.6298|America/Chicago
Miami|Estados Unidos|25.7617|-80.1918|America/New_York
Houston|Estados Unidos|29.7604|-95.3698|America/Chicago
San Antonio|Estados Unidos|29.4241|-98.4936|America/Chicago
Dallas|Estados Unidos|32.7767|-96.7970|America/Chicago
Phoenix|Estados Unidos|33.4484|-112.0740|America/Phoenix
San Francisco|Estados Unidos|37.7749|-122.4194|America/Los_Angeles
San Diego|Estados Unidos|32.7157|-117.1611|America/Los_Angeles
Seattle|Estados Unidos|47.6062|-122.3321|America/Los_Angeles
Denver|Estados Unidos|39.7392|-104.9903|America/Denver
Washington D. C.|Estados Unidos|38.9072|-77.0369|America/New_York
Boston|Estados Unidos|42.3601|-71.0589|America/New_York
Atlanta|Estados Unidos|33.7490|-84.3880|America/New_York
Las Vegas|Estados Unidos|36.1699|-115.1398|America/Los_Angeles
El Paso|Estados Unidos|31.7619|-106.4850|America/Denver
Toronto|Canadá|43.6532|-79.3832|America/Toronto
Montreal|Canadá|45.5019|-73.5674|America/Toronto
Vancouver|Canadá|49.2827|-123.1207|America/Vancouver
São Paulo|Brasil|-23.5505|-46.6333|America/Sao_Paulo
Río de Janeiro|Brasil|-22.9068|-43.1729|America/Sao_Paulo
Brasilia|Brasil|-15.7939|-47.8828|America/Sao_Paulo
Lisboa|Portugal|38.7223|-9.1393|Europe/Lisbon
Oporto|Portugal|41.1579|-8.6291|Europe/Lisbon
Andorra la Vella|Andorra|42.5063|1.5218|Europe/Andorra
Londres|Reino Unido|51.5074|-0.1278|Europe/London
Mánchester|Reino Unido|53.4808|-2.2426|Europe/London
Dublín|Irlanda|53.3498|-6.2603|Europe/Dublin
París|Francia|48.8566|2.3522|Europe/Paris
Marsella|Francia|43.2965|5.3698|Europe/Paris
Lyon|Francia|45.7640|4.8357|Europe/Paris
Toulouse|Francia|43.6047|1.4442|Europe/Paris
Burdeos|Francia|44.8378|-0.5792|Europe/Paris
Bruselas|Bélgica|50.8503|4.3517|Europe/Brussels
Ámsterdam|Países Bajos|52.3676|4.9041|Europe/Amsterdam
Berlín|Alemania|52.5200|13.4050|Europe/Berlin
Múnich|Alemania|48.1351|11.5820|Europe/Berlin
Fráncfort|Alemania|50.1109|8.6821|Europe/Berlin
Hamburgo|Alemania|53.5511|9.9937|Europe/Berlin
Zúrich|Suiza|47.3769|8.5417|Europe/Zurich
Ginebra|Suiza|46.2044|6.1432|Europe/Zurich
Viena|Austria|48.2082|16.3738|Europe/Vienna
Roma|Italia|41.9028|12.4964|Europe/Rome
Milán|Italia|45.4642|9.1900|Europe/Rome
Nápoles|Italia|40.8518|14.2681|Europe/Rome
Atenas|Grecia|37.9838|23.7275|Europe/Athens
Estocolmo|Suecia|59.3293|18.0686|Europe/Stockholm
Oslo|Noruega|59.9139|10.7522|Europe/Oslo
Copenhague|Dinamarca|55.6761|12.5683|Europe/Copenhagen
Helsinki|Finlandia|60.1699|24.9384|Europe/Helsinki
Varsovia|Polonia|52.2297|21.0122|Europe/Warsaw
Praga|Chequia|50.0755|14.4378|Europe/Prague
Budapest|Hungría|47.4979|19.0402|Europe/Budapest
Bucarest|Rumanía|44.4268|26.1025|Europe/Bucharest
Kiev|Ucrania|50.4501|30.5234|Europe/Kyiv
Moscú|Rusia|55.7558|37.6173|Europe/Moscow
Estambul|Turquía|41.0082|28.9784|Europe/Istanbul
Tel Aviv|Israel|32.0853|34.7818|Asia/Jerusalem
El Cairo|Egipto|30.0444|31.2357|Africa/Cairo
Casablanca|Marruecos|33.5731|-7.5898|Africa/Casablanca
Lagos|Nigeria|6.5244|3.3792|Africa/Lagos
Nairobi|Kenia|-1.2921|36.8219|Africa/Nairobi
Johannesburgo|Sudáfrica|-26.2041|28.0473|Africa/Johannesburg
Dubái|Emiratos Árabes Unidos|25.2048|55.2708|Asia/Dubai
Bombay|India|19.0760|72.8777|Asia/Kolkata
Nueva Delhi|India|28.6139|77.2090|Asia/Kolkata
Bangkok|Tailandia|13.7563|100.5018|Asia/Bangkok
Singapur|Singapur|1.3521|103.8198|Asia/Singapore
Yakarta|Indonesia|-6.2088|106.8456|Asia/Jakarta
Manila|Filipinas|14.5995|120.9842|Asia/Manila
Hong Kong|China|22.3193|114.1694|Asia/Hong_Kong
Shanghái|China|31.2304|121.4737|Asia/Shanghai
Pekín|China|39.9042|116.4074|Asia/Shanghai
Seúl|Corea del Sur|37.5665|126.9780|Asia/Seoul
Tokio|Japón|35.6762|139.6503|Asia/Tokyo
Sídney|Australia|-33.8688|151.2093|Australia/Sydney
Melbourne|Australia|-37.8136|144.9631|Australia/Melbourne
Perth|Australia|-31.9505|115.8605|Australia/Perth
Auckland|Nueva Zelanda|-36.8485|174.7633|Pacific/Auckland`;
const CITIES = CITY_DATA.split('\n').map((l) => {
  const [name, country, lat, lon, tz, region = '', legacy] = l.split('|');
  return { name, country, lat: +lat, lon: +lon, tz, region, legacy: legacy === '1' };
});
/* Clave guardada de una ciudad: «nombre|país», o «nombre|país|región» para los
   municipios añadidos después, porque hay nombres repetidos (Barbosa, Armenia…) */
const cityKey = (c) => (c.region && !c.legacy ? `${c.name}|${c.country}|${c.region}` : `${c.name}|${c.country}`);
const cityLabel = (c) => [c.name, c.region && c.region !== c.name ? c.region : '', c.country].filter(Boolean).join(', ');

/* ── Textos de interpretación ─────────────────────────────────────── */
const SIGN_TEXT = {
  aries: { kw: 'impulso, coraje, franqueza', style: 'con iniciativa, valentía y algo de impaciencia', strong: 'Arranca proyectos, defiende lo suyo y contagia energía.', challenge: 'Sostener lo que empieza y escuchar antes de reaccionar.' },
  tauro: { kw: 'constancia, sensualidad, calma', style: 'de forma estable, sensual y paciente', strong: 'Construye a largo plazo, da seguridad y disfruta de lo concreto.', challenge: 'Soltar la resistencia al cambio y la posesividad.' },
  geminis: { kw: 'curiosidad, ingenio, versatilidad', style: 'con curiosidad, agilidad mental y ganas de conversar', strong: 'Conecta ideas y personas, aprende rápido y comunica con gracia.', challenge: 'Profundizar y comprometerse sin dispersarse.' },
  cancer: { kw: 'sensibilidad, cuidado, memoria', style: 'de forma protectora, emotiva e intuitiva', strong: 'Cuida, crea hogar y percibe lo que sienten los demás.', challenge: 'No encerrarse por miedo a sufrir ni vivir anclado en el pasado.' },
  leo: { kw: 'creatividad, orgullo, generosidad', style: 'con calidez, teatralidad y deseo de brillar', strong: 'Inspira, lidera con el corazón y celebra la vida.', challenge: 'No depender del aplauso y dejar brillar a los demás.' },
  virgo: { kw: 'análisis, servicio, precisión', style: 'con método, sentido práctico y atención al detalle', strong: 'Mejora lo que toca, organiza y ayuda de forma útil.', challenge: 'Soltar la autocrítica y el perfeccionismo.' },
  libra: { kw: 'armonía, diplomacia, estética', style: 'con elegancia, tacto y búsqueda de equilibrio', strong: 'Media en conflictos, crea belleza y tiene en cuenta al otro.', challenge: 'Decidir sin depender de la aprobación ajena.' },
  escorpio: { kw: 'intensidad, profundidad, poder', style: 'con intensidad, reserva y pasión', strong: 'Va al fondo de las cosas, se regenera y es leal hasta el final.', challenge: 'Confiar y soltar el control, los celos o el rencor.' },
  sagitario: { kw: 'expansión, fe, aventura', style: 'con entusiasmo, optimismo y sed de sentido', strong: 'Abre horizontes, enseña y contagia esperanza.', challenge: 'Cumplir lo prometido y no huir de los límites.' },
  capricornio: { kw: 'ambición, disciplina, responsabilidad', style: 'con seriedad, estrategia y perseverancia', strong: 'Alcanza metas difíciles, es fiable y administra bien el tiempo.', challenge: 'Permitirse disfrutar y mostrar vulnerabilidad.' },
  acuario: { kw: 'libertad, originalidad, comunidad', style: 'de forma independiente, original y algo distante', strong: 'Innova, piensa en el colectivo y respeta la diferencia.', challenge: 'Conectar con sus propias emociones y no rebelarse por sistema.' },
  piscis: { kw: 'empatía, imaginación, entrega', style: 'con sensibilidad, compasión y fantasía', strong: 'Comprende sin juzgar, crea y conecta con lo sutil.', challenge: 'Poner límites y no evadirse de la realidad.' },
};

const PLANET_MEANING = {
  sun: 'tu identidad y propósito vital', moon: 'tus emociones y necesidades íntimas', mercury: 'tu forma de pensar y comunicar',
  venus: 'tu manera de amar y lo que valoras', mars: 'tu impulso, tu deseo y tu forma de actuar', jupiter: 'tu fe y tu manera de crecer',
  saturn: 'tus responsabilidades y lecciones de madurez', uranus: 'tu necesidad de libertad y cambio', neptune: 'tu sensibilidad, tus ideales y tu inspiración',
  pluto: 'tu capacidad de transformación profunda', node: 'la dirección de crecimiento que te reta', lilith: 'lo que reprimes o reclamas con fuerza',
  asc: 'la imagen que proyectas', mc: 'tu vocación y tu meta pública',
};
const PLANET_SHORT = {
  sun: 'identidad', moon: 'emociones', mercury: 'mente', venus: 'afecto', mars: 'deseo', jupiter: 'expansión', saturn: 'compromiso',
  uranus: 'libertad', neptune: 'idealismo', pluto: 'intensidad', node: 'destino', lilith: 'instinto', asc: 'presencia', mc: 'proyección',
};

const HOUSE_NAME = ['Identidad', 'Recursos', 'Comunicación', 'Hogar', 'Creatividad', 'Rutina y salud', 'Pareja', 'Transformación', 'Horizontes', 'Vocación', 'Amistades', 'Inconsciente'];
const HOUSE_THEME = [
  'la identidad, el cuerpo y la forma de presentarte', 'el dinero, los recursos y la autoestima', 'la comunicación, los hermanos y el entorno cercano',
  'el hogar, la familia y las raíces', 'la creatividad, el romance, el juego y los hijos', 'el trabajo diario, la salud y los hábitos',
  'la pareja, los socios y los acuerdos', 'la intimidad, las crisis y los recursos compartidos', 'los viajes, los estudios superiores y las creencias',
  'la carrera, la vocación y la imagen pública', 'las amistades, los grupos y los proyectos de futuro', 'el inconsciente, el retiro y la vida espiritual',
];

const ASPECT_VERB = {
  conj: 'se funden en una sola fuerza', tri: 'fluyen juntas con naturalidad', sex: 'colaboran cuando les das ocasión',
  sq: 'chocan y te empujan a actuar', opp: 'tiran en direcciones opuestas y piden equilibrio', qx: 'necesitan ajustes constantes', ssx: 'se rozan de forma sutil',
};

const PILLAR_INTRO = {
  sun: (s) => `Tu Sol en ${s} describe tu esencia y aquello que vienes a desarrollar.`,
  moon: (s) => `Tu Luna en ${s} muestra cómo sientes, qué necesitas para estar en calma y cómo te cuidas.`,
  asc: (s) => `Tu Ascendente en ${s} es la primera impresión que das y la forma en que te lanzas a la vida.`,
};

const DIGNITY = {
  sun: { dom: ['leo'], exa: ['aries'] }, moon: { dom: ['cancer'], exa: ['tauro'] }, mercury: { dom: ['geminis', 'virgo'], exa: ['virgo'] },
  venus: { dom: ['tauro', 'libra'], exa: ['piscis'] }, mars: { dom: ['aries', 'escorpio'], exa: ['capricornio'] },
  jupiter: { dom: ['sagitario', 'piscis'], exa: ['cancer'] }, saturn: { dom: ['capricornio', 'acuario'], exa: ['libra'] },
  uranus: { dom: ['acuario'], exa: [] }, neptune: { dom: ['piscis'], exa: [] }, pluto: { dom: ['escorpio'], exa: [] },
};

const ELEMENT_TEXT = {
  fuego: 'Fuego: entusiasmo, acción y confianza. Te mueves por la inspiración.',
  tierra: 'Tierra: sentido práctico, constancia y apego a lo tangible.',
  aire: 'Aire: ideas, palabras y relaciones. Necesitas comprender y compartir.',
  agua: 'Agua: emoción, intuición y vínculo. Sientes antes de pensar.',
};
const ELEMENT_LACK = {
  fuego: 'Con poco fuego puede costarte arrancar o confiar en ti sin pruebas.',
  tierra: 'Con poca tierra lo concreto (dinero, horarios, cuerpo) pide atención consciente.',
  aire: 'Con poco aire cuesta tomar distancia y poner en palabras lo que vives.',
  agua: 'Con poca agua las emociones pueden quedar en segundo plano o resultar ajenas.',
};
const MODE_TEXT = {
  cardinal: 'Cardinal: tomas la iniciativa y abres caminos.',
  fijo: 'Fijo: sostienes, profundizas y resistes el cambio.',
  mutable: 'Mutable: te adaptas, conectas y te transformas con facilidad.',
};

const SYN_PAIR = {
  'sun-moon': 'la identidad de una persona y el mundo emocional de la otra', 'venus-mars': 'la atracción y el deseo',
  'moon-moon': 'los ritmos emocionales y los hábitos', 'mercury-mercury': 'la forma de pensar y de hablar',
  'venus-venus': 'los gustos y la forma de dar cariño', 'sun-sun': 'los propósitos y el orgullo', 'moon-venus': 'la ternura y el afecto',
  'mars-mars': 'la energía y la manera de discutir', 'sun-venus': 'la admiración y el afecto', 'sun-mars': 'el empuje y el liderazgo',
  'moon-mars': 'la emoción y el deseo', 'mercury-moon': 'la escucha y la comprensión mutua', 'mercury-sun': 'la comprensión de quién es el otro',
  'mercury-venus': 'la conversación amable y el humor', 'sun-asc': 'el reconocimiento inmediato', 'moon-asc': 'la sensación de familiaridad',
  'venus-asc': 'el gusto por cómo se ve el otro', 'mars-asc': 'la química física',
};
const SYN_PLANET = {
  saturn: 'el compromiso, los límites y la estabilidad', jupiter: 'el crecimiento y la generosidad', pluto: 'la intensidad y la transformación mutua',
  uranus: 'la sorpresa, la libertad y la chispa', neptune: 'el idealismo, la inspiración y la confusión posible', node: 'la sensación de encuentro destinado',
  lilith: 'la fascinación y lo no dicho',
};
const SYN_NATURE = {
  armónico: 'facilita', tenso: 'genera roces y también chispa en', mixto: 'intensifica', menor: 'matiza',
};

const CATEGORIES = [
  { key: 'atraccion', name: 'Atracción', desc: 'Química entre Venus, Marte, el Sol y el Ascendente.' },
  { key: 'emocion', name: 'Emociones', desc: 'Sintonía de la Luna: sentirse en casa con el otro.' },
  { key: 'comunicacion', name: 'Comunicación', desc: 'Contactos de Mercurio: entenderse al hablar.' },
  { key: 'compromiso', name: 'Compromiso', desc: 'Saturno y los luminares: estabilidad y lealtad.' },
  { key: 'crecimiento', name: 'Crecimiento', desc: 'Júpiter y los nodos: lo que la relación os ayuda a ampliar.' },
];
