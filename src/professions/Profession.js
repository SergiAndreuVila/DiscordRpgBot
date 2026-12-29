class Profession {
  constructor(professionId, name, description = "") {
    if (professionId === undefined || professionId === null || !name) {
      throw new Error("Profession requires professionId and name.");
    }

    this.professionId = professionId;
    this.name = name;
    this.description = description;
  }

  amountOfResources(professionExperience = 0) {
    const xp = Number.isFinite(professionExperience)
      ? Math.max(0, professionExperience)
      : 0;

    if (xp <= 1000) {
      return Math.floor(Math.random() * 5) + 1;
    }

    // Escalado provisional para no dejar a 0 a jugadores veteranos
    return Math.floor(Math.random() * 5) + 3;
  }
}

module.exports = Profession;