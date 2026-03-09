import { Hero } from "./hero";

export class HeroList {
  heroes: Hero[] = [];
  addHero(name: string, skills: string[]) {
    const hero = new Hero(name, skills);
    //Копія масиву з новим героєм, щоб не мутувати оригінальний масив
    this.heroes = [...this.heroes, hero];
  }
  getAllHeroes(): Hero[] {
    return this.heroes;
  }
  // Метод фільтрації (наприклад, за наявністю певної навички)
  filterBySkill(searchTerm: string): Hero[] {
    if (!searchTerm) return this.heroes;
    return this.heroes.filter((h) =>
      h.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    );
  }
}
