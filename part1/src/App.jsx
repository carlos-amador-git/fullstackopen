
const App = () => {
  const friends = [
    {
      id: 1,
      name: 'Maya',
      age: 25,
      pets: ['cat', 'dog'],
    },
    {
      id: 2,
      name: 'John',
      age: 30,
      pets: ['parrot'],
    },
    {
      id: 3,
      name: 'Sarah',
      age: 28,
      pets: [],
    },
  ]

  return (
    <div>
      <p>{friends[0].name} {friends[0].age}</p>
      <p>{friends[1].name} {friends[1].age}</p>
    </div>
  )
}

export default App