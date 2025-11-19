const sampleTasks = [
  {
    id: 't1',
    title: 'Buy groceries',
    description: 'Milk, eggs, vegetables',
    image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=60',
    completed: false,
    createdAt: Date.now() - 1000 * 60 * 60 * 24
  },
  {
    id: 't2',
    title: 'Finish assignment',
    description: 'Complete the React task manager assignment',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=60',
    completed: true,
    createdAt: Date.now() - 1000 * 60 * 60 * 2
  }
];

export default sampleTasks;