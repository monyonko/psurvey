
export const positionReducer = (state, action) =>
{
    switch (action.type) {
        case "ADVANCE":
            return({
                ...state,
                state : state + 1,
        })
        case "CLEAR":
            return({
                state: null,
            })
        default:
          return state;
      }
}

export const  ClientReducer = (state, action) => {
    switch(action.type){
        case "IDENTIFY":
            return(
                action.payload
            )
        default:
            return state;
    }
}
export const CurrentItemReducer = (state, action) => {
    switch(action.type){
        case "INCREMENT":
            return{
                ...state,
                state : state + 1
        }
        case "DECREMENT":
            return{
                ...state,
                state: state - 1
            }
        default:
            return state;
    }
}

export const UserAnswersReducer = (state, action) => {
    switch(action.type){
        case "UPDATE":
            return{
                ...state,
                state: {...state.myAnswers, [action.key]: action.payload}
        }
        default:
            return state;
    }
}
export const UserReducer = (state, action) => {
    switch(action.type){
        case "MY_EMAIL":
            return(
                action.payload
            )
        default:
            return state;

    }
}

