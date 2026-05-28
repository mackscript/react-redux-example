import { ADD_TODO, EDIT_TODO, DELETE_TODO, IS_COMPLETED } from "./action";

export interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
}

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: [],
};

export const todoReducer = (state = initialState, action: any): TodoState => {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          { id: Date.now(), text: action.payload, isCompleted: false },
        ],
      };
    case DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter((el) => el.id !== action.payload),
      };

    case EDIT_TODO:
      return {
        ...state,
        todos: state.todos.map((el) =>
          el.id === action.payload?.id
            ? { ...el, text: action.payload?.text }
            : el,
        ),
      };

    case IS_COMPLETED:
      return {
        ...state,
        todos: state.todos.map((el) =>
          el.id === action.payload
            ? { ...el, isCompleted: !el.isCompleted }
            : el,
        ),
      };

    default:
      return state;
  }
};
