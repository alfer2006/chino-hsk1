const LECCIONES=[{n:1,zh:"AI小语，你好！",es:"¡Hola, Xiaoyu!",
textos:[
{a:"01-1",t:"El primer día de clase, en el despacho",l:[["王一飞","AI小语，你好！","AI Xiǎoyǔ, nǐ hǎo!","¡Hola, Xiaoyu!"],["小语","王老师，你好！","Wáng lǎoshī, nǐ hǎo!","¡Hola, profesora Wang!"]]},
{a:"01-3",t:"Saludos en clase",l:[["王一飞","大家好！","Dàjiā hǎo!","¡Hola a todos!"],["学生们","老师，您好！","Lǎoshī, nín hǎo!","¡Hola, profesora!"],["小语","你们好！","Nǐmen hǎo!","¡Hola a todos!"],["学生们","你好，小语！","Nǐ hǎo, Xiǎoyǔ!","¡Hola, Xiaoyu!"]]},
{a:"01-5",t:"Dar las gracias y despedirse",l:[["学生们","谢谢！","Xièxie!","¡Gracias!"],["小语","不客气！","Bú kèqi!","¡De nada!"],["王一飞","同学们，再见！","Tóngxuémen, zàijiàn!","¡Adiós, chicos!"],["学生们","老师，再见！","Lǎoshī, zàijiàn!","¡Adiós, profesora!"]]}],
voz:["01-2","01-4","01-6"],
vocab:[["你好","nǐ hǎo","hola"],["王老师","Wáng lǎoshī","profesora Wang"],["大家","dàjiā","todos"],["好","hǎo","bien, bueno"],["学生","xuésheng","estudiante"],["们","men","sufijo de plural (personas)"],["老师","lǎoshī","profesor/a"],["您","nín","usted"],["你们","nǐmen","vosotros, ustedes"],["谢谢","xièxie","gracias"],["不客气","bú kèqi","de nada"],["同学","tóngxué","compañero de clase"],["再见","zàijiàn","adiós"]],
trabalenguas:{a:"01-7",zh:"妈种麻，我放马。马吃麻，妈骂马。",py:"Mā zhòng má, wǒ fàng mǎ. Mǎ chī má, mā mà mǎ.",es:"Mamá planta lino, yo cuido el caballo. El caballo se come el lino, mamá regaña al caballo."},
wb:{audios:["w01-1","w01-2"],paginas:4}}];
const V=LECCIONES[0].vocab,by=s=>s.split(" ").map(z=>V.find(v=>v[0]===z));
Object.assign(LECCIONES[0],{obj:["Saludar, dar las gracias y despedirte","Usar 您 (usted)"],palabras:[by("你好 王老师"),by("大家 好 学生 们 老师 您 你们"),by("谢谢 不客气 同学 再见")],consejo:[1,"您 es la forma de respeto, para mayores o personas a las que se respeta."],sol:"Ejercicio 5 (imágenes, de izquierda a derecha): 1, 3, 2"});
const P2=[[["请问","qǐngwèn","perdone, una pregunta"],["你","nǐ","tú"],["叫","jiào","llamarse"],["什么","shénme","qué"],["名字","míngzi","nombre"],["我","wǒ","yo"]],[["不","bù","no"],["是","shì","ser"],["对不起","duìbuqǐ","lo siento"],["没关系","méi guānxi","no pasa nada"],["没事","méishì","no es nada"]],[["很","hěn","muy"],["高兴","gāoxìng","contento"],["认识","rènshi","conocer"],["也","yě","también"]]];
LECCIONES.push({n:2,zh:"我叫李文",es:"Me llamo Li Wen",obj:["Presentarte con tu nombre chino","Pedir perdón y responder","Orden básico de la frase","Cómo se forman los nombres chinos"],
textos:[
{a:"02-1",t:"Conocer a los alumnos en clase",l:[["王一飞","请问，你叫什么名字？","Qǐngwèn, nǐ jiào shénme míngzi?","Perdona, ¿cómo te llamas?"],["陈天中","我叫陈天中。","Wǒ jiào Chén Tiānzhōng.","Me llamo Chen Tianzhong."]]},
{a:"02-3",t:"Una confusión en el campus",l:[["陈天中","你好，安妮！","Nǐ hǎo, Ānnī!","¡Hola, Annie!"],["白家月","你好，陈天中！我不是安妮，我是白家月。","Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.","¡Hola! No soy Annie, soy Bai Jiayue."],["陈天中","对不起！","Duìbuqǐ!","¡Perdón!"],["白家月","没关系！","Méi guānxi!","¡No pasa nada!"]]},
{a:"02-5",t:"Primer encuentro",l:[["李文","你好！我叫李文。","Nǐ hǎo! Wǒ jiào Lǐ Wén.","¡Hola! Me llamo Li Wen."],["白家月","你好！我叫白家月。","Nǐ hǎo! Wǒ jiào Bái Jiāyuè.","¡Hola! Me llamo Bai Jiayue."],["李文","很高兴认识你。","Hěn gāoxìng rènshi nǐ.","Encantado de conocerte."],["白家月","认识你我也很高兴。","Rènshi nǐ wǒ yě hěn gāoxìng.","Yo también estoy encantada."]]}],
voz:["02-2","02-4","02-6"],palabras:P2,vocab:P2.flat(),
consejo:[2,"El nombre chino es apellido + nombre: 李 (Li) + 文 (Wen)."],
aula:[1,"<b>Orden de la frase: sujeto + verbo + objeto.</b> 我 叫 陈天中.<br>Lee en voz alta: 你叫什么名字？ · 我叫白家月。 · 我是学生。"],
trabalenguas:{a:"02-7",zh:"七加一，再减一，加完减完等于几？加完减完还是七。",py:"Qī jiā yī, zài jiǎn yī, jiāwán jiǎnwán děngyú jǐ? Jiāwán jiǎnwán háishi qī.",es:"Siete más uno, menos uno: ¿cuánto da al sumar y restar? Sigue siendo siete."},
wb:{audios:["w02-1","w02-2"],paginas:4},sol:"Ejercicio 4 (imágenes, de izquierda a derecha): 3, 1, 4, 2"});
const TITULOS="AI小语，你好！|我叫李文|我是中国人|我有两个孩子|今天我休息|你的手机号是多少？|我晚上六点半下班|我爸爸也在医院工作|我明天上午在学校学习|这儿的苹果真便宜！|我读大学呢|昨天下雪了|请给我一杯茶|我看了一个电影|大兴机场见！".split("|");
LECCIONES[1].aulas={2:LECCIONES[1].aula[1]};
const P3=[[["人","rén","persona"],["的","de","partícula de posesión o atributo"],["中国","Zhōngguó","China"],["法国","Fǎguó","Francia"],["中文","Zhōngwén","chino (idioma)"]],[["这","zhè","este, esto"],["谁","shéi / shuí","quién"],["女朋友","nǚpéngyou","novia"],["哪","nǎ","cuál"],["国","guó","país"],["她","tā","ella"],["泰国","Tàiguó","Tailandia"]],[["喂","wèi","hola (al teléfono), oye"],["姐姐","jiějie","hermana mayor"],["工作","gōngzuò","trabajo"],["还","hái","todavía"],["忙","máng","ocupado"],["吗","ma","partícula de pregunta"],["对","duì","correcto, sí"],["太","tài","demasiado"],["我们","wǒmen","nosotros"],["想","xiǎng","echar de menos"]]];
LECCIONES.push({n:3,zh:"我是中国人",es:"Soy chino",obj:["Usar frases con 是","Usar la partícula 的","Hacer preguntas de sí o no con 吗"],
textos:[
{a:"03-1",t:"Charla en el campus",l:[["李文","我是中国人。","Wǒ shì Zhōngguó rén.","Soy chino."],["白家月","我是法国人。我的中文老师也是中国人。","Wǒ shì Fǎguó rén. Wǒ de Zhōngwén lǎoshī yě shì Zhōngguó rén.","Soy francesa. Mi profesor de chino también es chino."]]},
{a:"03-3",t:"Fotos en el móvil",l:[["安妮","这是谁？","Zhè shì shéi?","¿Quién es?"],["陈天中","这是我女朋友。","Zhè shì wǒ nǚpéngyou.","Es mi novia."],["安妮","你女朋友是哪国人？","Nǐ nǚpéngyou shì nǎ guó rén?","¿De qué país es tu novia?"],["陈天中","她也是泰国人。","Tā yě shì Tàiguó rén.","Ella también es tailandesa."]]},
{a:"03-5",t:"Videollamada en casa",l:[["王一雪","喂，一飞！","Wèi, Yīfēi!","¡Hola, Yifei!"],["王一飞","姐姐！","Jiějie!","¡Hermana!"],["王一雪","你工作还忙吗？","Nǐ gōngzuò hái máng ma?","¿Sigues con mucho trabajo?"],["王一飞","对，还很忙。你也很忙吗？","Duì, hái hěn máng. Nǐ yě hěn máng ma?","Sí, mucho todavía. ¿Tú también?"],["王一雪","我不太忙。我们很想你。","Wǒ bú tài máng. Wǒmen hěn xiǎng nǐ.","No demasiado. Te echamos mucho de menos."],["王一飞","我也想你们。","Wǒ yě xiǎng nǐmen.","Yo también a vosotros."]]}],
voz:["03-2","03-4","03-6"],palabras:P3,vocab:P3.flat(),consejo:[2,"谁 también se puede pronunciar shuí."],
aulas:{1:"<b>1. 是</b> indica igualdad o categoría. Negación: 不是. 我是法国人。她是中文老师。我老师不是法国人。<br><br><b>2. 的</b> va entre el poseedor y lo poseído: 白家月的中文老师, 你的名字. Con pronombre + familiar o persona se puede omitir: 我老师.",3:"<b>3. Preguntas con 吗:</b> frase + 吗？ 你也很忙吗？你是她的中文老师吗？你有姐姐吗？"},
trabalenguas:{a:"03-7",zh:"四是四，十是十。十四是十四，四十是四十。",py:"Sì shì sì, shí shì shí. Shísì shì shísì, sìshí shì sìshí.",es:"Cuatro es cuatro, diez es diez. Catorce es catorce, cuarenta es cuarenta."},
extra:`<h3>综合练习 Ejercicios</h3><p>Rellena con: 哪 · 吗 · 谁 · 中国人 · 想</p><p>1) 你工作忙___？<br>2) 我很___你们。<br>3) 白家月：你是___国人？ 李文：我是___。<br>4) 白家月：她是___？ 安妮：她是陈天中的女朋友。</p><details><summary>Ver respuestas</summary><p>1) 吗 · 2) 想 · 3) 哪, 中国人 · 4) 谁</p></details><h3>课堂活动 Actividad</h3><p>Preséntate y presenta a otras personas: 我叫…，我是…人。…是我同学，他是…</p><h3>学习小结 Repaso (lecciones 1-3)</h3><p>Marca en las tarjetas las palabras que ya sabes y repasa las demás.</p>`,
wb:{audios:["w03-1","w03-2"],paginas:4},sol:"Ejercicio 4 (imágenes, de izquierda a derecha): 3, 4, 1, 2"});
const P4=[[["有","yǒu","tener"],["多少","duōshao","cuántos"],["个","gè","clasificador general"]],[["哥哥","gēge","hermano mayor"],["呢","ne","¿y…?"],["没有","méiyǒu","no tener"],["家","jiā","familia, casa"],["几","jǐ","cuántos (pocos)"],["口","kǒu","clasificador de miembros de la familia"],["爸爸","bàba","padre"],["妈妈","māma","madre"],["妹妹","mèimei","hermana menor"],["和","hé","y"]],[["儿子","érzi","hijo"],["孩子","háizi","niño, hijos"],["女儿","nǚ'ér","hija"],["岁","suì","años de edad"],["他","tā","él"],["今年","jīnnián","este año"],["多","duō","cuánto (grado)"],["大","dà","mayor (de edad), grande"]]];
LECCIONES.push({n:4,zh:"我有两个孩子",es:"Tengo dos hijos",obj:["Expresar posesión con 有","Preguntar con A…，B呢？","Números y clasificadores","Preguntar la edad"],
textos:[
{a:"04-1",t:"Charla en casa",l:[["刘明","一飞忙吗？","Yīfēi máng ma?","¿Está ocupada Yifei?"],["王一雪","她很忙。","Tā hěn máng.","Está muy ocupada."],["刘明","她有多少个学生？","Tā yǒu duōshao gè xuésheng?","¿Cuántos alumnos tiene?"],["王一雪","她有二十个学生。","Tā yǒu èrshí gè xuésheng.","Tiene veinte alumnos."]]},
{a:"04-3",t:"Un descanso en la empresa",l:[["王一雪","我有两个哥哥，你呢？","Wǒ yǒu liǎng gè gēge, nǐ ne?","Tengo dos hermanos mayores, ¿y tú?"],["杨同乐","我没有哥哥。","Wǒ méiyǒu gēge.","Yo no tengo."],["王一雪","你家有几口人？","Nǐ jiā yǒu jǐ kǒu rén?","¿Cuántos sois en tu familia?"],["杨同乐","我家有四口人，爸爸、妈妈、妹妹和我。","Wǒ jiā yǒu sì kǒu rén, bàba, māma, mèimei hé wǒ.","Somos cuatro: mi padre, mi madre, mi hermana y yo."]]},
{a:"04-5",t:"Un encuentro en la calle",l:[["杨同乐","这是您儿子吗？","Zhè shì nín érzi ma?","¿Es su hijo?"],["王一雪","是的。我有两个孩子，一个儿子，一个女儿。","Shì de. Wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ'ér.","Sí. Tengo un hijo y una hija."],["杨同乐","您儿子几岁？","Nín érzi jǐ suì?","¿Cuántos años tiene su hijo?"],["王一雪","他今年五岁。","Tā jīnnián wǔ suì.","Este año tiene cinco."],["杨同乐","您女儿多大？","Nín nǚ'ér duō dà?","¿Y su hija?"],["王一雪","她今年十二。","Tā jīnnián shí'èr.","Este año tiene doce."]]}],
voz:["04-2","04-4","04-6"],palabras:P4,vocab:P4.flat(),consejo:[3,"A menores de diez años se pregunta 几岁; a mayores, 多大."],
aulas:{1:"<b>有</b> indica posesión; negación: 没有.<br><br><b>Números:</b> 零0 一1 二2 三3 四4 五5 六6 七7 八8 九9 十10 · 十一11 · 二十20 · 九十九99 · 一百100 · 二百零八208 · 一千1000 · 九千九百九十九9999.<br>二 (èr) se usa al contar y en números; 两 (liǎng) antes de un clasificador: 两个人.",2:"<b>呢</b> devuelve la pregunta: 我有两个哥哥，你呢？<br><br><b>Número + clasificador + nombre:</b> 四口人, 两个哥哥."},
extra:`<h3>综合练习 Ejercicios</h3><p>Rellena con: 呢 · 二十 · 没 · 口 · 大</p><p>1) 王一飞老师有___个学生。<br>2) 杨同乐家有四___人。<br>3) 王一雪：我有两个孩子，你___？ 杨同乐：我___孩子。<br>4) 您女儿今年多___？</p><details><summary>Ver respuestas</summary><p>1) 二十 · 2) 口 · 3) 呢, 没 · 4) 大</p></details><h3>课堂活动 Actividad</h3><p>En parejas, preguntad por la familia y la edad: 你家有几口人？你今年多大？</p>`,
wb:{audios:["w04-1","w04-2","w04-3"],paginas:9},sol:""});
const S=s=>s.trim().split("\n").map(x=>x.split("|")),ej=(o,f,r)=>`<h3>综合练习 Ejercicios</h3><p>Rellena con: ${o}</p><p>${f}</p><details><summary>Ver respuestas</summary><p>${r}</p></details>`,act=t=>`<h3>课堂活动 Actividad</h3><p>${t}</p>`;
function add(n,zh,es,obj,tit,dlg,pal,aulas,consejo,extra,wa){const P=pal.map(S);LECCIONES.push({n,zh,es,obj,textos:dlg.map((d,k)=>({a:`${String(n).padStart(2,"0")}-${2*k+1}`,t:tit[k],l:S(d)})),voz:[2,4,6].map(k=>`${String(n).padStart(2,"0")}-${k}`),palabras:P,vocab:P.flat(),aulas,consejo,extra,wb:{audios:Array.from({length:wa},(_,k)=>`w${String(n).padStart(2,"0")}-${k+1}`),paginas:n===5?9:8},sol:""})}
add(5,"今天我休息","Hoy libro",["Decir fechas y días de la semana","Usar 会 (saber hacer)","Frases con predicado nominal"],["La fecha","¿Sabes cocinar?","Un ordenador nuevo"],[
`王一雪|今天几号？|Jīntiān jǐ hào?|¿Qué día es hoy?
刘明|今天9月8号。|Jīntiān jiǔ yuè bā hào.|Hoy es 8 de septiembre.
王一雪|星期几？|Xīngqī jǐ?|¿Qué día de la semana?
刘明|星期日。今天我休息。|Xīngqīrì. Jīntiān wǒ xiūxi.|Domingo. Hoy libro.`,
`王一雪|你会做饭吗？|Nǐ huì zuò fàn ma?|¿Sabes cocinar?
杨同乐|我会做。|Wǒ huì zuò.|Sí.
王一雪|你会做什么？|Nǐ huì zuò shénme?|¿Qué sabes hacer?
杨同乐|我会做面条儿、饺子，也会做一些菜。星期天我也做饭。|Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài. Xīngqītiān wǒ yě zuò fàn.|Fideos, jiaozi y algunos platos. Los domingos también cocino.`,
`王一雪|同乐，下班吗？|Tónglè, xiàbān ma?|Tongle, ¿sales ya?
杨同乐|下班。|Xiàbān.|Sí.
王一雪|这是你的新电脑吗？|Zhè shì nǐ de xīn diànnǎo ma?|¿Es tu ordenador nuevo?
杨同乐|是的，是我的新电脑。|Shì de, shì wǒ de xīn diànnǎo.|Sí.
王一雪|真好看！|Zhēn hǎokàn!|¡Qué bonito!
杨同乐|我也很喜欢它。|Wǒ yě hěn xǐhuan tā.|A mí también me gusta mucho.`],[
`今天|jīntiān|hoy
号|hào|día del mes
月|yuè|mes
日|rì|día
星期|xīngqī|semana
星期日|Xīngqīrì|domingo
星期天|Xīngqītiān|domingo
休息|xiūxi|descansar`,
`会|huì|saber hacer
做饭|zuò fàn|cocinar
做|zuò|hacer
面条儿|miàntiáor|fideos
饺子|jiǎozi|jiaozi (empanadillas)
一些|yìxiē|algunos
菜|cài|plato, verdura`,
`下班|xiàbān|salir del trabajo
新|xīn|nuevo
电脑|diànnǎo|ordenador
真|zhēn|de verdad, qué…
好看|hǎokàn|bonito
喜欢|xǐhuan|gustar
它|tā|ello`],{1:"<b>Fechas:</b> 年 → 月 → 日/号 → 星期. 2024年10月22号，星期二.<br>Meses: número + 月. Días: 星期一 a 星期六; domingo 星期日/星期天.<br><b>Predicado nominal:</b> 今天9月8号。我妹妹12岁。",2:"<b>会</b> + verbo: capacidad aprendida. 你会做饭吗？我不会做菜。"},[1,"9月8号 también puede decirse 9月8日."],
ej("菜 · 喜欢 · 6月22号 · 新 · 真","1) 今天___。<br>2) 杨同乐有一个___电脑。<br>3) 你会做这两个___吗？<br>4) 你的电脑___好看！我也很___。","1) 6月22号 · 2) 新 · 3) 菜 · 4) 真, 喜欢")+act("Juego: pregunta 你会…吗？ y responde 我会 / 我不会."),3);
add(6,"你的手机号是多少？","¿Cuál es tu número de móvil?",["Dar y usar números de teléfono","Frases con varios verbos","Usar 想","Preguntar con 怎么"],["Pedir el número","Ir al supermercado","Planes para cenar"],[
`李文|家月，你的手机号是多少？|Jiāyuè, nǐ de shǒujī hào shì duōshao?|Jiayue, ¿cuál es tu número?
白家月|我的手机号是+33 601493190。|Wǒ de shǒujī hào shì…|Mi número es +33 601493190.
李文|我的手机号是+86 13552721160。|Wǒ de shǒujī hào shì…|El mío es +86 13552721160.
白家月|好的。|Hǎo de.|Vale.`,
`陈天中|家月，明天你去哪儿？|Jiāyuè, míngtiān nǐ qù nǎr?|¿Adónde vas mañana?
白家月|我想去超市买东西。|Wǒ xiǎng qù chāoshì mǎi dōngxi.|Quiero ir al súper a comprar.
陈天中|你去超市买什么？|Nǐ qù chāoshì mǎi shénme?|¿Qué vas a comprar?
白家月|我想买些牛奶。|Wǒ xiǎng mǎi xiē niúnǎi.|Quiero comprar leche.`,
`王一雪|星期天我们去哪儿吃晚饭？|Xīngqītiān wǒmen qù nǎr chī wǎnfàn?|¿Dónde cenamos el domingo?
刘明|我还想去西安饭店。|Wǒ hái xiǎng qù Xī'ān Fàndiàn.|Quiero volver al Restaurante Xi'an.
刘小雪|那边的包子非常好吃，我想吃包子。|Nàbiān de bāozi fēicháng hǎochī, wǒ xiǎng chī bāozi.|Allí los baozi están riquísimos, quiero comerlos.
刘小明|妈妈，我想吃米饭，不想吃包子。|Māma, wǒ xiǎng chī mǐfàn, bù xiǎng chī bāozi.|Mamá, quiero arroz, no baozi.
王一雪|好的。我们怎么去？|Hǎo de. Wǒmen zěnme qù?|Vale. ¿Cómo vamos?
刘明|坐出租车去。|Zuò chūzūchē qù.|En taxi.`],[
`手机|shǒujī|móvil
电话|diànhuà|teléfono, llamada
号|hào|número`,
`明天|míngtiān|mañana
去|qù|ir
哪儿|nǎr|dónde
想|xiǎng|querer
超市|chāoshì|supermercado
买|mǎi|comprar
东西|dōngxi|cosa
些|xiē|unos, algo de
牛奶|niúnǎi|leche`,
`吃|chī|comer
晚饭|wǎnfàn|cena
那边|nàbiān|allí
包子|bāozi|baozi (bollo al vapor)
非常|fēicháng|muy, muchísimo
好吃|hǎochī|rico
米饭|mǐfàn|arroz cocido
怎么|zěnme|cómo
坐|zuò|ir en
出租车|chūzūchē|taxi
西安饭店|Xī'ān Fàndiàn|Restaurante Xi'an`],{2:"<b>想</b> + verbo: deseo o intención. 我想去超市。我哥哥不想休息。",3:"<b>Verbos en serie:</b> finalidad (我想去超市买东西) o modo (我们坐出租车去西安饭店).<br><b>怎么</b> + verbo: 我们怎么去？"},[1,"Los números de teléfono se leen cifra a cifra; el 1 se lee yāo."],
ej("多少 · 买 · 米饭 · 坐 · 去","1) 我想___超市___牛奶。<br>2) 我们___出租车去西安饭店吃晚饭。<br>3) 妈妈：你想吃什么？孩子：我想吃___。<br>4) 你的手机号是___？","1) 去, 买 · 2) 坐 · 3) 米饭 · 4) 多少")+act("Decid qué queréis desayunar el lunes, martes y sábado.")+"<h3>学习小结 Repaso (lecciones 4-6)</h3><p>Repasa con las tarjetas las palabras que aún no sabes.</p>",3);
add(7,"我晚上六点半下班","Salgo a las seis y media",["Decir la hora","Sugerir con 吧","Confirmar hechos con 呢","Posición de adverbios y expresiones de tiempo"],["¿Qué hora es?","Ir al cine","Llamada desde el trabajo"],[
`白家月|现在几点？|Xiànzài jǐ diǎn?|¿Qué hora es?
安妮|早上八点四十。|Zǎoshang bā diǎn sìshí.|Las 8:40 de la mañana.
白家月|我上午十点十分有课。|Wǒ shàngwǔ shí diǎn shí fēn yǒu kè.|Tengo clase a las 10:10.
安妮|好的，我们下午两点见吧。|Hǎo de, wǒmen xiàwǔ liǎng diǎn jiàn ba.|Vale, nos vemos a las 2 de la tarde.`,
`李文|下午我想去电影院看电影，你去吗？|Xiàwǔ wǒ xiǎng qù diànyǐngyuàn kàn diànyǐng, nǐ qù ma?|Esta tarde quiero ir al cine, ¿vienes?
白家月|我不想去，下午还有事。|Wǒ bù xiǎng qù, xiàwǔ hái yǒu shì.|No, tengo cosas que hacer.
李文|好的。明天呢？|Hǎo de. Míngtiān ne?|Vale. ¿Y mañana?
白家月|我明天下午两点还上课呢，四点半下课。|Wǒ míngtiān xiàwǔ liǎng diǎn hái shàngkè ne, sì diǎn bàn xiàkè.|Mañana a las 2 tengo clase; salgo a las 4:30.`,
`王一雪|喂，你在哪儿呢？|Wèi, nǐ zài nǎr ne?|Oye, ¿dónde estás?
刘明|我在家里呢。|Wǒ zài jiā li ne.|En casa.
王一雪|我晚上六点半下班。|Wǒ wǎnshang liù diǎn bàn xiàbān.|Salgo a las 6:30.
刘明|我八点去医院上班。|Wǒ bā diǎn qù yīyuàn shàngbān.|Entro en el hospital a las 8.
王一雪|好的，你去店里买些菜吧。|Hǎo de, nǐ qù diàn li mǎi xiē cài ba.|Pues ve a la tienda a comprar verdura.
刘明|好，我十分钟后去。|Hǎo, wǒ shí fēnzhōng hòu qù.|Vale, voy en diez minutos.`],[
`现在|xiànzài|ahora
点|diǎn|hora (en punto)
早上|zǎoshang|mañana temprano
上午|shàngwǔ|mañana
分|fēn|minuto
课|kè|clase
下午|xiàwǔ|tarde
见|jiàn|ver, quedar
吧|ba|partícula de sugerencia`,
`电影院|diànyǐngyuàn|cine
看|kàn|ver, leer
电影|diànyǐng|película
事|shì|asunto
上课|shàngkè|tener clase
呢|ne|partícula enunciativa
半|bàn|media
下课|xiàkè|salir de clase`,
`在|zài|estar en
家|jiā|casa
里|lǐ|dentro
晚上|wǎnshang|noche
医院|yīyuàn|hospital
上班|shàngbān|ir a trabajar
店|diàn|tienda
菜|cài|verdura
分钟|fēnzhōng|minuto (duración)
后|hòu|después`],{1:"<b>Hora:</b> 点 (horas) + 分 (minutos). 9:00 九点 · 15:40 十五点四十 · 22:05 二十二点零五. Franjas: 上午, 中午, 下午, 晚上 antes de la hora.<br><b>吧</b>: propuesta o petición. 我们下午三点见吧。",2:"Adverbios y tiempo van <b>antes</b> del verbo o adjetivo: 我不想去。她上午十点半上课。<br><b>呢</b> al final confirma un hecho: 我明天下午两点还上课呢。"},[3,"里 es neutro (li) tras 家 o 超市; tras 这 o 那 se lee lǐ."],
ej("医院 · 十二点半 · 课 · 现在 · 见","1) 她星期天没有___。<br>2) 我们中午___下课，下午两点___吧。<br>3) 对不起，我___有事呢，你去吧。<br>4) 你今天晚上几点去___上班？","1) 课 · 2) 十二点半, 见 · 3) 现在 · 4) 医院")+act("Cada uno dice su hora de comer, descansar y salir de clase."),2);
add(8,"我爸爸也在医院工作","Mi padre también trabaja en un hospital",["Describir lugares y posiciones","Usar 在 para indicar lugar","Usar 能 (poder)"],["Un gatito","Quedar en la librería","En el hospital"],[
`白家月|房间外有一只小猫。|Fángjiān wài yǒu yì zhī xiǎo māo.|Fuera de la habitación hay un gatito.
陈天中|我没看见，它在哪儿呢？|Wǒ méi kànjiàn, tā zài nǎr ne?|No lo veo, ¿dónde está?
白家月|它在桌子下呢。|Tā zài zhuōzi xià ne.|Está debajo de la mesa.
陈天中|这只小猫真漂亮！|Zhè zhī xiǎo māo zhēn piàoliang!|¡Qué gatito tan bonito!`,
`白家月|我们在哪儿见呢？|Wǒmen zài nǎr jiàn ne?|¿Dónde quedamos?
李文|在学校书店前见吧。|Zài xuéxiào shūdiàn qián jiàn ba.|Delante de la librería de la escuela.
白家月|好的。下午两点你能到吗？|Hǎo de. Xiàwǔ liǎng diǎn nǐ néng dào ma?|¿Puedes llegar a las 2?
李文|我能到。我在学校吃午饭。|Wǒ néng dào. Wǒ zài xuéxiào chī wǔfàn.|Sí, como en la escuela.`,
`刘明|小胡，还没吃饭呢？|Xiǎo Hú, hái méi chī fàn ne?|Hu, ¿aún no has comido?
胡医生|没吃呢。|Méi chī ne.|Todavía no.
刘明|大医院病人多，医生非常忙。|Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.|En los hospitales grandes hay muchos pacientes.
胡医生|是的。我爸爸也在医院工作，他也非常忙。|Shì de. Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.|Sí. Mi padre también trabaja en un hospital y está muy ocupado.
刘明|你家有两个医生？|Nǐ jiā yǒu liǎng gè yīshēng?|¿Hay dos médicos en tu familia?
胡医生|对。|Duì.|Sí.`],[
`房间|fángjiān|habitación
外|wài|fuera
只|zhī|clasificador de animales
小|xiǎo|pequeño
猫|māo|gato
没|méi|no
看见|kànjiàn|ver
桌子|zhuōzi|mesa
下|xià|debajo
漂亮|piàoliang|bonito`,
`在|zài|en
学校|xuéxiào|escuela
书店|shūdiàn|librería
前|qián|delante
能|néng|poder
到|dào|llegar
午饭|wǔfàn|comida (mediodía)`,
`饭|fàn|comida
大|dà|grande
病人|bìngrén|paciente
多|duō|mucho
医生|yīshēng|médico
工作|gōngzuò|trabajar
胡医生|Hú yīshēng|doctor Hu`],{1:"<b>Posición:</b> 上 encima, 下 debajo, 里 dentro, 外 fuera, 前 delante, 后 detrás, 外边 fuera. 房间里有一只小猫。",2:"<b>在</b> + lugar va antes del verbo: 我在学校吃午饭。<br><b>能</b> + verbo: capacidad o posibilidad. 下午两点你能到吗？"},[1,"El clasificador puede ir directamente tras 这 o 那: 这只小猫."],
ej("哪儿 · 在 · 桌子 · 书店 · 能","1) 胡医生的爸爸___医院工作。<br>2) 我下午两点___到学校。<br>3) 小猫在___呢？小猫在___下。<br>4) 我们去___，你去吗？","1) 在 · 2) 能 · 3) 哪儿, 桌子 · 4) 书店")+act("En parejas: preguntad dónde está un objeto (我的手机在哪儿？).")+'<h3>汉字 Escritura</h3><img src="img/esc08.jpg" alt="Cuaderno de escritura, lección 8">',2);
LECCIONES[6].wb.paginas=LECCIONES[7].wb.paginas=9;
const escImagen=(...p)=>"<h3>汉字 Escritura</h3>"+p.map(k=>'<img src="img/esc-'+k+'.jpg" alt="Cuaderno de escritura">').join("");
add(9,"我明天上午在学校学习","Mañana estudio en la escuela",["Expresar existencia con 有 y 是","Orden de tiempo y lugar","Ordinales con 第","El ocio en China"],["Hay un cine","El libro de la silla","El fin de semana"],[
`李文|学校前边有一家电影院。|Xuéxiào qiánbian yǒu yì jiā diànyǐngyuàn.|Delante de la escuela hay un cine.
白家月|对。我们晚上去那个电影院看电影吧。|Duì. Wǒmen wǎnshang qù nàge diànyǐngyuàn kàn diànyǐng ba.|Sí. Vamos esta noche a ese cine.
李文|好！我们七点在电影院外边见，好吗？|Hǎo! Wǒmen qī diǎn zài diànyǐngyuàn wàibian jiàn, hǎo ma?|¿Quedamos a las 7 fuera del cine?
白家月|好的，晚上七点见！|Hǎo de, wǎnshang qī diǎn jiàn!|¡Vale, a las 7!`,
`白家月|椅子上有一本中文书，那是谁的书？|Yǐzi shang yǒu yì běn Zhōngwén shū, nà shì shéi de shū?|Hay un libro de chino en la silla, ¿de quién es?
陈天中|是我的书，谢谢。这是我的第二本中文书。|Shì wǒ de shū, xièxie. Zhè shì wǒ de dì-èr běn Zhōngwén shū.|Es mío, gracias. Es mi segundo libro de chino.
白家月|不客气。你明天上午在哪儿？|Bú kèqi. Nǐ míngtiān shàngwǔ zài nǎr?|De nada. ¿Dónde estarás mañana por la mañana?
陈天中|我明天上午在学校学习。|Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.|Estudiando en la escuela.`,
`王一雪|明天星期六，你做什么？|Míngtiān Xīngqīliù, nǐ zuò shénme?|Mañana es sábado, ¿qué harás?
杨同乐|我白天在家里读书，晚上和朋友们去外边唱歌。|Wǒ báitiān zài jiā li dúshū, wǎnshang hé péngyoumen qù wàibian chànggē.|De día leo en casa; de noche salgo a cantar con amigos.
王一雪|你唱歌很好听。|Nǐ chànggē hěn hǎotīng.|Cantas muy bien.
杨同乐|谢谢！您星期六做什么？|Xièxie! Nín Xīngqīliù zuò shénme?|¡Gracias! ¿Y usted el sábado?
王一雪|我在家里做饭、看电视，和孩子们、小狗玩。|Wǒ zài jiā li zuò fàn, kàn diànshì, hé háizimen, xiǎo gǒu wán.|Cocino, veo la tele y juego con los niños y el perrito.
杨同乐|我也有一只小狗。|Wǒ yě yǒu yì zhī xiǎo gǒu.|Yo también tengo un perrito.`],[
`前边|qiánbian|delante
边|biān|lado
家|jiā|clasificador de negocios
那个|nàge|ese
外边|wàibian|fuera`,
`椅子|yǐzi|silla
上|shang|sobre
本|běn|clasificador de libros
书|shū|libro
那|nà|ese
第|dì|prefijo ordinal
学习|xuéxí|estudiar`,
`做|zuò|hacer
白天|báitiān|de día
读书|dúshū|leer
和|hé|con
朋友|péngyou|amigo
唱|chàng|cantar
歌|gē|canción
好听|hǎotīng|que suena bien
电视|diànshì|televisión
狗|gǒu|perro
玩|wán|jugar`],{1:"<b>Existencia:</b> lugar + 有/是 + algo. 学校前边有一家电影院。<br><b>Tiempo antes que lugar:</b> 我们七点在电影院外边见。",2:"<b>第</b> + número (+ clasificador + nombre): 第一，第二个，第一本书。"},[1,"那个 se oye a menudo como nèige."],
ej("是 · 好听 · 在学校 · 今天上午 · 椅子","1) ___上有一只小猫，房间外___一只小狗。<br>2) 她___在家里学习。<br>3) 你唱歌很___。<br>4) 我下午还___上课。","1) 椅子, 是 · 2) 今天上午 · 3) 好听 · 4) 在学校")+act("Juego de rol con los tres diálogos.")+"<h3>学习小结 Repaso (lecciones 7-9)</h3><p>Repasa con las tarjetas.</p>"+escImagen(2,3),2);
add(10,"这儿的苹果真便宜！","¡Qué baratas las manzanas!",["Preguntar y decir precios","Frases con adjetivo como predicado","Usar 怎么样","Conocer el renminbi"],["Comprar una taza","En el mercado","Ropa para los niños"],[
`王一雪|请问，有杯子吗？|Qǐngwèn, yǒu bēizi ma?|Perdone, ¿tienen tazas?
售货员|有，杯子在这边。|Yǒu, bēizi zài zhèbian.|Sí, aquí.
王一雪|多少钱一个？|Duōshao qián yí gè?|¿Cuánto cuesta una?
售货员|这些五块钱一个，那些十块钱一个。|Zhèxiē wǔ kuài qián yí gè, nàxiē shí kuài qián yí gè.|Estas cinco yuanes, aquellas diez.
王一雪|我买这个吧。|Wǒ mǎi zhège ba.|Me llevo esta.`,
`王一雪|这儿的水果真不少！|Zhèr de shuǐguǒ zhēn bù shǎo!|¡Cuánta fruta hay aquí!
售货员|您想买什么？|Nín xiǎng mǎi shénme?|¿Qué quiere?
王一雪|我想买两斤苹果。|Wǒ xiǎng mǎi liǎng jīn píngguǒ.|Dos jin de manzanas.
售货员|苹果三块五一斤。这些七块二，七块钱吧。|Píngguǒ sān kuài wǔ yì jīn. Zhèxiē qī kuài èr, qī kuài qián ba.|A 3,5 el jin. Son 7,2; dejémoslo en 7.
王一雪|好的，这儿的苹果真便宜！|Hǎo de, zhèr de píngguǒ zhēn piányi!|¡Qué baratas!`,
`王一雪|这家商店衣服真多！这件一百元，怎么样？|Zhè jiā shāngdiàn yīfu zhēn duō! Zhè jiàn yìbǎi yuán, zěnmeyàng?|¡Cuánta ropa! Esta vale 100, ¿qué tal?
刘明|好看，也不贵。|Hǎokàn, yě bú guì.|Bonita y no es cara.
王一雪|小雪能穿，买一件吧。|Xiǎoxuě néng chuān, mǎi yí jiàn ba.|A Xiaoxue le vale, compremos una.
刘明|好的。小明能穿吗？|Hǎo de. Xiǎomíng néng chuān ma?|Vale. ¿Y a Xiaoming?
王一雪|不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。|Bù néng. Zhèxiē shì nǚ háizi chuān de yīfu, nán háizi de yīfu zài nàr.|No. Esta es ropa de niña; la de niño está allí.
刘明|好的。|Hǎo de.|Vale.`],[
`杯子|bēizi|taza, vaso
售货员|shòuhuòyuán|dependiente
这边|zhèbian|aquí
钱|qián|dinero
这些|zhèxiē|estos
块|kuài|yuan (coloquial)
那些|nàxiē|aquellos`,
`这儿|zhèr|aquí
水果|shuǐguǒ|fruta
少|shǎo|poco
斤|jīn|medio kilo
苹果|píngguǒ|manzana
便宜|piányi|barato`,
`商店|shāngdiàn|tienda
衣服|yīfu|ropa
件|jiàn|clasificador de prendas
元|yuán|yuan
怎么样|zěnmeyàng|qué tal
贵|guì|caro
穿|chuān|vestir
女|nǚ|femenino
男|nán|masculino
那儿|nàr|allí`],{1:"<b>Dinero:</b> 元/块 → 角/毛 → 分. 3元 三块 · 3.2元 三块二 · 0.2元 两毛 · 202.2元 二百零二块两毛。",2:"<b>Adjetivo como predicado</b>, sin 是: 我的房间不大。这儿的水果真不少！",3:"<b>怎么样？</b> pide opinión: 这个杯子怎么样？"},[0,""],
ej("杯子 · 怎么样 · 多少 · 这些 · 块","1) 请问，这本书___钱？<br>2) 这个___不便宜，六十五___钱一个。<br>3) ___苹果很好吃，你买一些吧。<br>4) 这件衣服___？","1) 多少 · 2) 杯子, 块 · 3) 这些 · 4) 怎么样")+act("Juego de rol: dependiente y clientes.")+escImagen(4,5),2);
LECCIONES[8].wb.paginas=LECCIONES[9].wb.paginas=9;
add(11,"我读大学呢","Estudio en la universidad",["Expresar acciones en curso","Preguntas afirmativo-negativas","Usar 要"],["Camino del restaurante","La universidad","¿Se ha levantado?"],[
`王一飞|喂，李文，你什么时候能到饭店？|Wèi, Lǐ Wén, nǐ shénme shíhou néng dào fàndiàn?|Li Wen, ¿cuándo llegas al restaurante?
李文|还不知道，正在找呢。它是不是在超市后边？|Hái bù zhīdào, zhèngzài zhǎo ne. Tā shì bu shì zài chāoshì hòubian?|Aún no sé, lo estoy buscando. ¿Está detrás del súper?
王一飞|是的。你开车没开车？|Shì de. Nǐ kāichē méi kāichē?|Sí. ¿Vas conduciendo?
李文|我没开车，坐车呢。|Wǒ méi kāichē, zuò chē ne.|No, voy de pasajero.`,
`王一飞|你还在读大学吗？|Nǐ hái zài dú dàxué ma?|¿Sigues en la universidad?
李文|对，我读大学呢，还是大学生。|Duì, wǒ dú dàxué ne, hái shì dàxuéshēng.|Sí, aún soy universitario.
王一飞|你们学习忙不忙？|Nǐmen xuéxí máng bu máng?|¿Tenéis mucho que estudiar?
李文|非常忙，我学医，我们的课很多。|Fēicháng máng, wǒ xué yī, wǒmen de kè hěn duō.|Muchísimo. Estudio medicina y tenemos muchas clases.`,
`刘明|弟弟起床没起床呢？|Dìdi qǐchuáng méi qǐchuáng ne?|¿Se ha levantado tu hermano?
刘小雪|没起床呢，还在睡觉。|Méi qǐchuáng ne, hái zài shuìjiào.|No, sigue durmiendo.
刘明|还睡呢？他今天去不去那里？|Hái shuì ne? Tā jīntiān qù bu qù nàli?|¿Aún? ¿Hoy va allí o no?
刘小雪|去哪里？|Qù nǎli?|¿Adónde?
刘明|去超市。|Qù chāoshì.|Al supermercado.
刘小雪|我昨天问他，他对我说，他不去，他今天要和小朋友玩。|Wǒ zuótiān wèn tā, tā duì wǒ shuō, tā bú qù, tā jīntiān yào hé xiǎopéngyǒu wán.|Ayer le pregunté y me dijo que no va: hoy quiere jugar con sus amiguitos.`],[
`时候|shíhou|momento
饭店|fàndiàn|restaurante
知道|zhīdào|saber
正在|zhèngzài|estar (haciendo)
找|zhǎo|buscar
开车|kāichē|conducir
车|chē|vehículo`,
`在|zài|estar (haciendo)
读|dú|estudiar, cursar
大学|dàxué|universidad
大学生|dàxuéshēng|universitario
学|xué|estudiar
医|yī|medicina`,
`弟弟|dìdi|hermano menor
起床|qǐchuáng|levantarse
睡觉|shuìjiào|dormir
睡|shuì|dormir
那里|nàli|allí
哪里|nǎli|dónde
昨天|zuótiān|ayer
问|wèn|preguntar
对|duì|a, hacia
说|shuō|decir
要|yào|querer
小朋友|xiǎopéngyǒu|niño`],{1:"<b>Afirmativo-negativa:</b> verbo/adjetivo + 不/没 + verbo/adjetivo: 是不是, 开车没开车, 忙不忙。",2:"<b>En curso:</b> 在/正在 + verbo (+呢), o verbo + 呢. Negación: 没(有). 学生们正在上课呢。",3:"<b>要</b> + verbo: querer o ir a hacer algo. 妈妈要去超市。"},[0,""],
ej("那里 · 睡觉 · 去不去 · 要 · 正在","1) 你___超市？<br>2) 她没在看电视，___学习呢。<br>3) 弟弟：姐姐，我们去___玩吧，好不好？ 姐姐：我不去，我___读书。<br>4) 妈妈：爸爸在做什么？ 孩子：他在___呢。","1) 去不去 · 2) 正在 · 3) 那里, 要 · 4) 睡觉")+act("Preguntad si vais a hacer algo: 你去不去吃牛肉？")+escImagen(6,7),2);
add(12,"昨天下雪了","Ayer nevó",["Hablar del tiempo","Describir una dolencia","Usar 了","Usar 太…了","Por qué se recomienda beber agua caliente"],["¿Qué tiempo hace?","En el ascensor","En el médico"],[
`王一雪|今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|¿Qué tiempo hace hoy?
王一飞|这里的天不太好，下雨了。|Zhèlǐ de tiān bú tài hǎo, xià yǔ le.|No muy bueno: se ha puesto a llover.
王一雪|雨大吗？|Yǔ dà ma?|¿Llueve mucho?
王一飞|有点儿大，我觉得很冷。|Yǒudiǎnr dà, wǒ juéde hěn lěng.|Bastante, y tengo frío.`,
`王一雪|昨天下雪了。|Zuótiān xià xuě le.|Ayer nevó.
杨同乐|是的，太冷了。|Shì de, tài lěng le.|Sí, qué frío.
王一雪|你昨天没来公司，生病了？|Nǐ zuótiān méi lái gōngsī, shēngbìng le?|Ayer no viniste, ¿estabas enfermo?
杨同乐|对，我昨天去医院看病了。|Duì, wǒ zuótiān qù yīyuàn kànbìng le.|Sí, fui al hospital.`,
`杨同乐|医生，我病了。|Yīshēng, wǒ bìng le.|Doctor, estoy enfermo.
胡医生|我看看。你觉得怎么样？|Wǒ kànkan. Nǐ juéde zěnmeyàng?|A ver. ¿Cómo se siente?
杨同乐|我很冷。|Wǒ hěn lěng.|Tengo mucho frío.
胡医生|好的，吃一点儿药，今天休息半天吧。|Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.|Tome algo de medicina y descanse medio día.
杨同乐|好的。|Hǎo de.|Vale.
胡医生|回家后再喝些热水。|Huí jiā hòu zài hē xiē rè shuǐ.|Al llegar a casa beba agua caliente.`],[
`天气|tiānqì|tiempo atmosférico
这里|zhèlǐ|aquí
天|tiān|tiempo, cielo
下雨|xià yǔ|llover
了|le|partícula de cambio
雨|yǔ|lluvia
有点儿|yǒudiǎnr|un poco
觉得|juéde|sentir, creer
冷|lěng|frío`,
`下|xià|caer (lluvia, nieve)
雪|xuě|nieve
来|lái|venir
公司|gōngsī|empresa
生病|shēngbìng|enfermar
看病|kànbìng|ir al médico`,
`病|bìng|estar enfermo
一点儿|yìdiǎnr|un poco
药|yào|medicina
天|tiān|día
回|huí|volver
再|zài|luego
喝|hē|beber
热|rè|caliente
水|shuǐ|agua`],{1:"<b>Frases sin sujeto:</b> 下雨了。上课了。<br><b>了</b> al final indica cambio o situación nueva. Negación con 没, sin 了: 没起床呢。",2:"<b>太…了</b> intensifica: 太冷了！"},[3,"看看 (verbo repetido) indica una acción breve: «a ver»."],
ej("怎么样 · 雪 · 了 · 看 · 太","1) 外边正在下___，___冷了！<br>2) 他去公司工作___。<br>3) 医生：你觉得___？ 杨同乐：我很冷。<br>4) 你昨天去医院___病了吗？","1) 雪, 太 · 2) 了 · 3) 怎么样 · 4) 看")+act("Juego de rol: médico y paciente.")+"<h3>学习小结 Repaso (lecciones 10-12)</h3><p>Repasa con las tarjetas.</p>"+escImagen(8,9),2);
LECCIONES[10].wb.paginas=LECCIONES[11].wb.paginas=9;
add(13,"请给我一杯茶","Una taza de té, por favor",["Frases con dos objetos (给, 问)","Usar 可以","Verbo + 一下","Pedir comida"],["Una pregunta","En la cafetería","En el restaurante"],[
`白家月|王老师，我可以再问您一个问题吗？|Wáng lǎoshī, wǒ kěyǐ zài wèn nín yí gè wèntí ma?|Profesora, ¿puedo hacerle otra pregunta?
王一飞|可以。你有什么问题？|Kěyǐ. Nǐ yǒu shénme wèntí?|Claro. ¿Qué pregunta?
白家月|那个小店卖不卖手机？|Nàge xiǎo diàn mài bu mài shǒujī?|¿Aquella tiendecita vende móviles?
王一飞|我不知道。你可以打电话问一下。|Wǒ bù zhīdào. Nǐ kěyǐ dǎ diànhuà wèn yíxià.|No lo sé. Puedes llamar y preguntar.`,
`服务员|女士，请坐！您喝什么？|Nǚshì, qǐng zuò! Nín hē shénme?|Siéntese, señora. ¿Qué va a beber?
王一雪|我看一下。请给我一杯牛奶。|Wǒ kàn yíxià. Qǐng gěi wǒ yì bēi niúnǎi.|Déjeme ver. Un vaso de leche, por favor.
服务员|好的。您还要什么？|Hǎo de. Nín hái yào shénme?|¿Algo más?
王一雪|我还没吃早饭，再要这个面包和鸡蛋吧。|Wǒ hái méi chī zǎofàn, zài yào zhège miànbāo hé jīdàn ba.|No he desayunado: también este pan y huevo.`,
`服务员|先生，请坐！您要什么？|Xiānsheng, qǐng zuò! Nín yào shénme?|Siéntese, señor. ¿Qué desea?
刘明|我要一斤饺子。|Wǒ yào yì jīn jiǎozi.|Medio kilo de jiaozi.
服务员|好的。一斤饺子40个。|Hǎo de. Yì jīn jiǎozi sìshí gè.|Son 40 jiaozi.
刘明|40个太多了，我要一半吧。|Sìshí gè tài duō le, wǒ yào yíbàn ba.|Son demasiados, la mitad.
服务员|半斤20个。您想喝什么？|Bàn jīn èrshí gè. Nín xiǎng hē shénme?|Serán 20. ¿Qué quiere beber?
刘明|请给我一杯茶吧。|Qǐng gěi wǒ yì bēi chá ba.|Una taza de té, por favor.`],[
`可以|kěyǐ|poder
再|zài|otra vez, además
问题|wèntí|pregunta
卖|mài|vender
打电话|dǎ diànhuà|llamar por teléfono
一下|yíxià|un momento`,
`服务员|fúwùyuán|camarero
女士|nǚshì|señora
请|qǐng|por favor
坐|zuò|sentarse
给|gěi|dar
杯|bēi|taza, vaso (clasificador)
要|yào|pedir
早饭|zǎofàn|desayuno
这个|zhège|este
面包|miànbāo|pan
鸡蛋|jīdàn|huevo`,
`先生|xiānsheng|señor
一半|yíbàn|la mitad
茶|chá|té`],{1:"<b>可以</b>: posibilidad o permiso. 我可以坐吗？<br><b>Verbo + 一下</b>: acción breve. 请休息一下。",2:"<b>Dos objetos:</b> 给/问 + persona + cosa. 请给我一杯牛奶。我问老师两个问题。"},[0,""],
ej("一下 · 可以 · 给 · 问题 · 要","1) 请___我一杯热水。<br>2) 我们___一斤饺子。<br>3) 我___坐这儿吗？ 没___，请坐。<br>4) 你可以去问___。","1) 给 · 2) 要 · 3) 可以, 问题 · 4) 一下")+act("Juego de rol: camarero y clientes.")+escImagen(10,11),2);
add(14,"我看了一个电影","He visto una película",["Usar 了 para acciones completadas","Usar 都","Verbos separables","Hablar de los estudios"],["En el tren","Escribir caracteres","El colegio de los hijos"],[
`白家月|你们上火车后看见王老师了吗？|Nǐmen shàng huǒchē hòu kànjiàn Wáng lǎoshī le ma?|Al subir al tren, ¿visteis a la profesora Wang?
陈天中|没看见。中午车开后，有些人在看书，有些人睡觉了。|Méi kànjiàn. Zhōngwǔ chē kāi hòu, yǒuxiē rén zài kàn shū, yǒuxiē rén shuìjiào le.|No. Al salir el tren a mediodía, unos leían y otros se durmieron.
白家月|你呢？|Nǐ ne?|¿Y tú?
陈天中|我看了一个电影。|Wǒ kànle yí gè diànyǐng.|Yo vi una película.`,
`王一飞|你们会说汉语了，也会写汉字了吗？|Nǐmen huì shuō Hànyǔ le, yě huì xiě Hànzì le ma?|Ya habláis chino, ¿sabéis también escribirlo?
白家月|我们都会写了。|Wǒmen dōu huì xiě le.|Ya sabemos todos.
陈天中|老师，我听不见。|Lǎoshī, wǒ tīng bu jiàn.|Profesora, no oigo.
王一飞|请大家不要说话！请听老师的问题：你们都会写哪些汉字了？|Qǐng dàjiā búyào shuōhuà! Qǐng tīng lǎoshī de wèntí: nǐmen dōu huì xiě nǎxiē Hànzì le?|¡Silencio, por favor! ¿Qué caracteres sabéis escribir?
陈天中|我会写这些字了，您看！|Wǒ huì xiě zhèxiē zì le, nín kàn!|Sé escribir estos, ¡mire!`,
`刘明|明年女儿上中学。|Míngnián nǚ'ér shàng zhōngxué.|El año que viene la niña empieza secundaria.
王一雪|对。儿子也上小学了。|Duì. Érzi yě shàng xiǎoxué le.|Sí, y el niño primaria.
刘明|我们家有了一个中学生。|Wǒmen jiā yǒule yí gè zhōngxuéshēng.|Tendremos un estudiante de secundaria.
王一雪|还有了一个小学生。|Hái yǒule yí gè xiǎoxuéshēng.|Y otro de primaria.
刘明|上学后，他们都忙了。|Shàngxué hòu, tāmen dōu máng le.|Con el colegio estarán ocupados.
王一雪|是的。太晚了，睡觉吧。|Shì de. Tài wǎn le, shuìjiào ba.|Sí. Es muy tarde, a dormir.`],[
`上|shàng|subir a
火车|huǒchē|tren
中午|zhōngwǔ|mediodía
开|kāi|partir
有些|yǒuxiē|algunos
有的|yǒude|algunos
了|le|partícula de acción completada`,
`写|xiě|escribir
都|dōu|todos
听见|tīngjiàn|oír
不要|búyào|no (hagas)
说话|shuōhuà|hablar
听|tīng|escuchar
哪些|nǎxiē|cuáles
字|zì|carácter
汉语|Hànyǔ|chino (lengua)
汉字|Hànzì|carácter chino`,
`明年|míngnián|el año que viene
上|shàng|empezar (curso)
中学|zhōngxué|secundaria
小学|xiǎoxué|primaria
中学生|zhōngxuéshēng|alumno de secundaria
小学生|xiǎoxuéshēng|alumno de primaria
上学|shàngxué|ir a la escuela
他们|tāmen|ellos
她们|tāmen|ellas
它们|tāmen|ellos (cosas, animales)
晚|wǎn|tarde`],{1:"<b>了 tras el verbo</b>: acción completada. 我看了一个电影。Negación: 没 sin 了.<br><b>Verbos separables:</b> 睡觉→睡了一觉, 上课→上了课.",2:"<b>都</b>: todos; la negación va detrás: 同学们都没听见。"},[0,""],
ej("上学 · 了 · 都 · 听见 · 有的","1) 我写___很多汉字。<br>2) 他没___老师说什么。<br>3) 我看了一本书，___人在睡觉。<br>4) 明年___后，他们___忙了。","1) 了 · 2) 听见 · 3) 有的 · 4) 上学, 都")+act("Contad qué hicisteis el sábado o el domingo.")+escImagen(12,13),2);
add(15,"大兴机场见！","¡Nos vemos en el aeropuerto de Daxing!",["Hablar de planes de viaje","Usar …，还/也…","La mesa y la hospitalidad chinas","Conocer Pekín"],["Comida en casa","Las vacaciones","Viajar a Pekín"],[
`李文|你们爱吃哪个菜？|Nǐmen ài chī nǎge cài?|¿Qué plato os gusta?
白家月|我喜欢这个，也喜欢那个。|Wǒ xǐhuan zhège, yě xǐhuan nàge.|Me gusta este y también aquel.
陈天中|这些菜都好吃，还很好看。|Zhèxiē cài dōu hǎochī, hái hěn hǎokàn.|Todos están ricos y además son bonitos.
李文|我爱吃中国菜，也喜欢做。大家多吃点儿。|Wǒ ài chī Zhōngguó cài, yě xǐhuan zuò. Dàjiā duō chī diǎnr.|Me gusta comer y cocinar comida china. ¡Comed más!`,
`李文|你们都想去哪儿？|Nǐmen dōu xiǎng qù nǎr?|¿Adónde queréis ir?
安妮|去年我和男朋友去了西安，今年我想去北京。|Qùnián wǒ hé nánpéngyou qùle Xī'ān, jīnnián wǒ xiǎng qù Běijīng.|El año pasado fui a Xi'an con mi novio; este año quiero ir a Pekín.
白家月|前几年我去了西安，非常好玩儿。今年我也想去北京。|Qián jǐ nián wǒ qùle Xī'ān, fēicháng hǎowánr. Jīnnián wǒ yě xiǎng qù Běijīng.|Fui a Xi'an hace unos años y fue muy divertido. Este año también quiero ir a Pekín.
李文|我和王老师都是北京人，北京非常漂亮。|Wǒ hé Wáng lǎoshī dōu shì Běijīng rén, Běijīng fēicháng piàoliang.|La profesora Wang y yo somos de Pekín; es preciosa.`,
`王一飞|你们的飞机到北京要几个小时？|Nǐmen de fēijī dào Běijīng yào jǐ gè xiǎoshí?|¿Cuántas horas tarda vuestro vuelo a Pekín?
白家月|九个小时。|Jiǔ gè xiǎoshí.|Nueve.
王一飞|我家人都在北京，星期天我姐姐也有时间，她可以去机场接你们，你们也可以住我家。|Wǒ jiārén dōu zài Běijīng, Xīngqītiān wǒ jiějie yě yǒu shíjiān, tā kěyǐ qù jīchǎng jiē nǐmen, nǐmen yě kěyǐ zhù wǒ jiā.|Mi familia está en Pekín; el domingo mi hermana puede recogeros, y podéis alojaros en mi casa.
安妮|我们星期日早上八点到大兴机场，早不早？|Wǒmen Xīngqīrì zǎoshang bā diǎn dào Dàxīng Jīchǎng, zǎo bu zǎo?|Llegamos a Daxing el domingo a las 8, ¿es muy pronto?
王一飞|不早。|Bù zǎo.|No.
白家月|谢谢老师！那我们和您姐姐在大兴机场见！|Xièxie lǎoshī! Nà wǒmen hé nín jiějie zài Dàxīng Jīchǎng jiàn!|¡Gracias! Entonces vemos a su hermana en Daxing.`],[
`爱|ài|gustar mucho, amar
哪个|nǎge|cuál`,
`去年|qùnián|el año pasado
男朋友|nánpéngyou|novio
几|jǐ|unos cuantos
年|nián|año
好玩儿|hǎowánr|divertido
西安|Xī'ān|Xi'an
北京|Běijīng|Pekín`,
`飞机|fēijī|avión
要|yào|tardar, necesitar
小时|xiǎoshí|hora (duración)
家人|jiārén|familia
时间|shíjiān|tiempo
机场|jīchǎng|aeropuerto
接|jiē|ir a recoger
住|zhù|alojarse, vivir
早|zǎo|temprano
那|nà|entonces
大兴机场|Dàxīng Jīchǎng|aeropuerto de Daxing`],{1:"<b>…，也/还…</b> une dos ideas paralelas: 我喜欢这个，也喜欢那个。"},[0,""],
ej("爱 · 时间 · 早不早 · 都 · 飞机","1) 这本书有15课，我们___学了。<br>2) 我的家人都___喝茶。<br>3) 明天晚上十一点到，你觉得___？<br>4) 她们想坐___去北京。我们没有___，不能出去玩。","1) 都 · 2) 爱 · 3) 早不早 · 4) 飞机, 时间")+act("Invitad a alguien a cocinar comida china.")+"<h3>学习小结 Repaso (lecciones 13-15)</h3><p>Repasa con las tarjetas.</p>"+escImagen(14,15),2);
[12,13,14].forEach(k=>LECCIONES[k].wb.paginas=9);
