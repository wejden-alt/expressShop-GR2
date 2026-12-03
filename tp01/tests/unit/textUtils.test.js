describe('capitalize', () => {
  test('met la première lettre en majuscule', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('ne modifie pas le reste du texte', () => {
    // Arrange
    const input = 'chaise de bureau';
    // Act
    const result = capitalize(input);
    // Assert
    expect(result).toBe('Chaise de bureau');
  });

  test('laisse intact un texte qui commence déjà par une majuscule', () => {
    expect(capitalize('Hello WORLD')).toBe('Hello WORLD');
  });

  test('gère un texte d’un seul caractère', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('renvoie une chaîne vide pour une chaîne vide', () => {
    expect(capitalize('')).toBe('');
  });

  test('renvoie null tel quel', () => {
    expect(capitalize(null)).toBeNull();
  });

  test('renvoie undefined tel quel', () => {
    expect(capitalize(undefined)).toBeUndefined();
  });
});


describe('slugify' , ()=> {

 test('exemple de la spécification', () => {
 expect(slugify('Écran PC (24 pouces) !')).toBe('ecran-pc-24-pouces');
 });

 test('met tout en min', () => {
    expect(slugify('CASQUE').toBe('casque'))
 });

 test('une suite de separation', ()=> {
    expectt(slugify('a   - b').toBe('a-b'))
 })

 test('ne laisse pas des triret au debut de la chaine', ()=> {

    expect(slugify("!Promo").toBe('promo'))
 })

  test('ne laisse pas des triret a la fin de la chaine', ()=> {

    expect(slugify("Promo!").toBe('promo'))
 })
test.each([ [''], [null], [undefined]])('renvoie une chaine vide pour %p', (value => {

expect(slugify(value).toBe('')
})




})