// Décors et questions de saison. Chaque fête s'active et se retire toute seule selon la date du téléphone.
// Les dates du carnaval et de Pâques sont calculées, donc valables chaque année.
function paques(y){const a=y%19,b=y/100|0,c=y%100,d=b/4|0,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c/4|0,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return new Date(y,(n/31|0)-1,n%31+1)}
function feteDu(j=new Date()){
  const y=j.getFullYear(),t=new Date(y,j.getMonth(),j.getDate()),P=paques(y),d=n=>new Date(y,P.getMonth(),P.getDate()+n);
  if(t>=new Date(y,11,27)||t<=new Date(y,0,3))return "nouvelan";
  if(t<=d(-46))return "carnaval";      // jusqu'au mercredi des Cendres
  if(t>=d(-7)&&t<=d(1))return "paques"; // des Rameaux au lundi de Pâques
  if(t>=new Date(y,11,1))return "noel";
  return "";
}
const FETES={
nouvelan:{nom:"Nouvel An",titre:()=>{const j=new Date(),y=j.getFullYear()+(j.getMonth()>5?1:0);return [`Bonne année ${y} !`,`Happy New Year ${y}!`]}},
carnaval:{nom:"Carnaval",theme:"Carnaval",titre:()=>["C'est carnaval !","It's carnival time!"]},
paques:{nom:"Pâques",theme:"Pâques",titre:()=>["Joyeuses Pâques !","Happy Easter!"]},
noel:{nom:"Noël",theme:"Noël",titre:()=>["Jwayé Nwèl !","Merry Christmas!"]}
};
// Même format que questions.js.
const FETES_Q=[
["Carnaval","Comment s'appelle le roi du carnaval ?",["Vaval","Ti Jean","Compère Lapin","Bouki"],"C'est une grande effigie qui défile avec les groupes.","What is the king of the carnival called?",0,"He is a giant effigy paraded with the bands."],
["Carnaval","Quel jour brûle-t-on Vaval ?",["Le mercredi des Cendres","Le dimanche gras","Le lundi gras","Le Mardi gras"],"C'est la fin du carnaval.","On which day is Vaval burned?",["Ash Wednesday","Carnival Sunday","Carnival Monday","Mardi Gras"],"It marks the end of carnival."],
["Carnaval","Qu'est-ce qui défile le lundi gras ?",["Des mariages burlesques","Des bateaux fleuris","Des chevaux","Des vélos décorés"],"Des couples volontairement mal assortis.","What parades on Carnival Monday?",["Mock weddings","Flower boats","Horses","Decorated bikes"],"The couples are mismatched on purpose."],
["Carnaval","Quelles couleurs porte-t-on le mercredi des Cendres ?",["Noir et blanc","Rouge et noir","Jaune et vert"],"En signe de deuil pour Vaval.","Which colours are worn on Ash Wednesday?",["Black and white","Red and black","Yellow and green"],"As a sign of mourning for Vaval."],
["Carnaval","Quels personnages sortent le Mardi gras ?",["Les diables rouges","Les mariés burlesques","Les diablesses en noir et blanc"],"Les diablesses en noir et blanc, c'est le lendemain.","Which characters come out on Mardi Gras?",["The red devils","The mock newlyweds","The black-and-white she-devils"],"The she-devils come out the next day."],
["Carnaval","Quand commence le carnaval en Guadeloupe ?",["Vers l'Épiphanie","Au Mardi gras"],"Il dure donc plusieurs semaines.","When does carnival start in Guadeloupe?",["Around Epiphany","On Mardi Gras"],"So it lasts several weeks."],
["Carnaval","Qu'est-ce qu'Akiyo ?",["Un groupe de carnaval","Un plat épicé"],"Le mouvement est né à la fin des années 1970.","What is Akiyo?",["A carnival group","A spicy dish"],"The movement was born in the late 1970s."],
["Pâques","Quel plat de crabe mange-t-on à Pâques ?",["Le matété","Le bokit","Le bébélé","Le blanc-manger"],"Du crabe et du riz, parfumés au colombo.","Which crab dish is eaten at Easter?",0,"Crab and rice flavoured with colombo spices."],
["Pâques","Quelle commune se dit capitale du crabe ?",["Morne-à-l'Eau","Deshaies","Goyave","Saint-Claude"],"Elle organise la Fête du crabe à Pâques.","Which town calls itself the crab capital?",0,"It hosts the Crab Festival at Easter."],
["Pâques","Où beaucoup de familles campent-elles à Pâques ?",["Sur la plage","Au sommet de la Soufrière","Sur le port","Au marché"],"On y passe tout le week-end.","Where do many families camp at Easter?",["On the beach","At the top of La Soufrière","At the harbour","At the market"],"They stay the whole weekend."],
["Pâques","Avec quoi prépare-t-on le matété ?",["Du riz","Des pâtes","Des frites"],"Et du crabe, évidemment.","What is matété made with?",["Rice","Pasta","French fries"],"And crab, of course."],
["Pâques","Combien de jours dure le Carême, sans les dimanches ?",["40","30","50"],"Il va du mercredi des Cendres à Pâques.","How many days does Lent last, not counting Sundays?",0,"It runs from Ash Wednesday to Easter."],
["Pâques","Combien de pinces a un crabe ?",["2","4"],"Et huit pattes pour marcher.","How many claws does a crab have?",0,"Plus eight walking legs."],
["Pâques","La date de Pâques...",["Change chaque année","Est toujours la même"],"Entre le 22 mars et le 25 avril.","The date of Easter...",["Changes every year","Is always the same"],"It falls between 22 March and 25 April."],
["Noël","Comment appelle-t-on les soirées de cantiques de Noël ?",["Les chanté Nwèl","Les léwòz","Les déboulés","Les vidés"],"On s'y retrouve dès le début de l'Avent.","What are the Christmas carol evenings called?",["Chanté Nwèl","Léwòz","Déboulés","Vidés"],"They start with the first days of Advent."],
["Noël","Quelle boisson rouge est incontournable à Noël ?",["Le sirop de groseille","Le lait de coco","Le jus de canne","Le café"],"La groseille pays est une fleur, l'hibiscus.","Which red drink is a Christmas must?",["Sorrel syrup","Coconut milk","Sugar cane juice","Coffee"],"Sorrel is made from a hibiscus flower."],
["Noël","Qu'est-ce que le shrubb ?",["Un rhum à l'orange","Un gâteau au miel","Un tambour","Une danse"],"À boire avec modération, et jamais au volant.","What is shrubb?",["An orange-flavoured rum","A honey cake","A drum","A dance"],"Drink in moderation, and never before driving."],
["Noël","Quels pois accompagnent le repas de Noël ?",["Les pois d'Angole","Les pois chiches","Les petits pois"],"On les appelle aussi pois de bois.","Which peas go with Christmas dinner?",["Pigeon peas","Chickpeas","Garden peas"],"Locals also call them pois de bois."],
["Noël","Qu'est-ce que Kasika ?",["Un groupe de chanté Nwèl","Un gâteau de Noël","Une plage"],"Il a été fondé en 1986.","What is Kasika?",["A Christmas carol group","A Christmas cake","A beach"],"It was founded in 1986."],
["Noël","Quel animal Nwèl Kakado met-il à l'honneur ?",["L'écrevisse","Le crabe"],"La fête a lieu à Vieux-Habitants.","Which animal does Nwèl Kakado celebrate?",["The crayfish","The crab"],"The festival takes place in Vieux-Habitants."],
["Noël","Quelle température fait-il en journée à Noël ?",["Environ 28 °C","Environ 12 °C"],"Un Noël en maillot de bain, c'est possible.","How warm is it on Christmas Day?",["About 28 °C","About 12 °C"],"Christmas in swimwear is an option."]
];
