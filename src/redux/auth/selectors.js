//Access status check -> is the user currently inside?
export const selectIsLoggedIn = (state) => state.auth.isLoggedIn;

//User Information -> returns the name and email of the logged-in user
//use it usermenu
export const selectUser = (state) => state.auth.user;

//Refresh Status
export const selectIsRefreshing = (state) => state.auth.isRefreshing;
