let opskrift = [
'1. Lad smørret blive gyldent i en gryde. Sauter løg og hvidløg til løgene er klare.',
'2. Brun kødet i ca. 3 min. til det skifter farve.',
'3. Tilsæt grøntsager og tomatpuré og steg i 3 min. uden at grøntsagerne tager farve.',
'4. Tilsæt hakkede tomater, vand og timinan - og kog kødsaucen ved jævn varme og under låg i ca. 15 min.',
'5. Smag til med salt og peber.',
'6. Server kødsaucen med pasta.'];

function setup() {
  createCanvas(1920,1080);
  frameRate(2);
 
}

function draw() {
clear();
background(255);

for(let x = 0; x < 6; x += 1) {
  textSize(random(5,50));
  fill(x+random(0,250),x+random(0,250),x+random(0,250));
  
  text(opskrift[x],20,x*random(1,50)+50);
  }  
}
