import { configureStore, combineReducers } from '@reduxjs/toolkit'; // Import combineReducers
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import themeReducer from './themeSlice';
import tokenReducer from './tokenSlice';

const rootReducer = combineReducers({
    Theme: themeReducer,
    Token: tokenReducer,
});

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['Theme', 'Token'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/PURGE', 'persist/REGISTER'],
            },
        }),
});

// 5. Create the persistor
export const persistor = persistStore(store);