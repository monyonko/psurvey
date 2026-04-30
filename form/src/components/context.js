import { createContext, useState, useReducer, useContext} from 'react';
import { positionReducer, ClientReducer, CurrentItemReducer, UserAnswersReducer, UserReducer } from './reducer';


const GlobalContext = createContext();

const Context = ({children}) => {
    const initialPosition = 1;
    const clientType="fish";
    const itemNumber = 0;
    const myAnswers = {};
    const user = "";

    // const usePersistOneReducer = () => {
    //     const [savedState, saveState] = useLocalStorage(
    //       'initialPosition',
    //       initialPosition,
    //     )
    //     const reducerLocalStorage = useCallback(
    //       (state, action) => {
    //         const newState = positionReducer(state, action)
    //         saveState(newState);
    //         return newState
    //       },
    //       [saveState],
    //     )
    //     return useReducer(reducerLocalStorage, savedState)
    // }
    // const usePersistTwoReducer = () => {
    //     const [savedState, saveState] = useLocalStorage(
    //       'clientType',
    //       clientType,
    //     )
    //     const reducerLocalStorage = useCallback(
    //       (state, action) => {
    //         const newState = ClientReducer(state, action)
    //         saveState(newState)
    //         return newState
    //       },
    //       [saveState],
    //     )
    //     return useReducer(reducerLocalStorage, savedState)
    // }
    // const usePersistThreeReducer = () => {
    //     const [savedState, saveState] = useLocalStorage(
    //       'itemNumber',
    //       itemNumber,
    //     )
    //     const reducerLocalStorage = useCallback(
    //       (state, action) => {
    //         const newState = CurrentItemReducer(state, action)
    //         saveState(newState)
    //         return newState
    //       },
    //       [saveState],
    //     )
    //     return useReducer(reducerLocalStorage, savedState)
    // }
    // const usePersistFourReducer = () => {
    //     const [savedState, saveState] = useLocalStorage(
    //       'user',
    //       user,
    //     )
    //     const reducerLocalStorage = useCallback(
    //       (state, action) => {
    //         const newState = UserReducer(state, action)
    //         saveState(newState)
    //         return newState
    //       },
    //       [saveState],
    //     )
    //     return useReducer(reducerLocalStorage, savedState)
    // }
    // const usePersistFiveReducer = () => {
    //     const [savedState, saveState] = useLocalStorage(
    //       'myAnswers',
    //       myAnswers,
    //     )
    //     const reducerLocalStorage = useCallback(
    //       (state, action) => {
    //         const newState = UserAnswersReducer(state, action)
    //         saveState(newState);
    //         return newState
    //       },
    //       [saveState],
    //     )
    //     return useReducer(reducerLocalStorage, savedState)
    // }

    // const [state, dispatch] = usePersistOneReducer();
    // const [clientState, clientDispatch] = usePersistTwoReducer();
    // const [currentItemState, currentItemDispatch] = usePersistThreeReducer();
    // const [userAnswersState, userAnswersDispatch] = usePersistFiveReducer();
    // const [userState, userDispatch] = usePersistFourReducer();
    // const [qstState, qDispatch] = useReducer(CurrentItemReducer, qst)
    const [state, dispatch] = useReducer(positionReducer,initialPosition);
    const [clientState, clientDispatch] = useReducer(ClientReducer, clientType);
    const [currentItemState, currentItemDispatch] = useReducer(CurrentItemReducer, itemNumber);
    const [userAnswersState, userAnswersDispatch] = useReducer(UserAnswersReducer, myAnswers);
    const [userState, userDispatch] = useReducer(UserReducer, user);
    const [qst, setQst] = useState();
    const [fqst, setFqst] = useState();
    const [cqst, setCQst] = useState();
    const [pqst, setPQst] = useState();
    const [final, setFinal] = useState();
  

    return(
        <GlobalContext.Provider value={{ state, dispatch, clientState, clientDispatch, currentItemState, currentItemDispatch, userAnswersState, userAnswersDispatch, userState, userDispatch, qst, setQst,
            fqst, cqst, pqst, setFqst, setCQst, setPQst, final , setFinal}}>
            {children}
        </GlobalContext.Provider>
    )
}

export const GlobalContextState = () => {
    return useContext(GlobalContext);
};
  
export default Context;



