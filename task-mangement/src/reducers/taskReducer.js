export const ACTIONS = {
  LOAD: 'load',
  ADD: 'add',
  UPDATE: 'update',
  TOGGLE: 'toggle',
  DELETE: 'delete'
};

export default function taskReducer(state, action) {
  switch(action.type) {
    case ACTIONS.LOAD:
      return action.payload;
    case ACTIONS.ADD:
      return [action.payload, ...state];
    case ACTIONS.UPDATE:
      return state.map(t => t.id === action.payload.id ? {...t, ...action.payload.updates} : t);
    case ACTIONS.TOGGLE:
      return state.map(t => t.id === action.payload ? {...t, completed: !t.completed} : t);
    case ACTIONS.DELETE:
      return state.filter(t => t.id !== action.payload);
    default:
      return state;
  }
}