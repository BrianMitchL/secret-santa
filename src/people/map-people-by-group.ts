import type { Person } from 'gift-exchange';

export function mapPeopleByGroup(people: Person[]) {
  return people
    .reduce<
      {
        group: string | null;
        people: Person[];
      }[]
    >((acc, person) => {
      const group = acc.find((item) => item.group === (person.group ?? null));
      if (group) {
        group.people.push(person);
      } else {
        acc.push({
          group: person.group ?? null,
          people: [person],
        });
      }
      return acc;
    }, [])
    .toSorted((a, b) => {
      if (a.group === null || b.group === null) {
        return 1;
      }

      return a.group.localeCompare(b.group);
    });
}
