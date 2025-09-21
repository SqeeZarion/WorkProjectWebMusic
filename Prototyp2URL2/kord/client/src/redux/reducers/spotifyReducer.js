// client/src/redux/reducers/spotifyReducer.js
import {
    SET_ALBUM,
    SET_FAVORITE_ALBUMS,
    SET_ARTIST_ALBUMS,
    SET_SEARCH_ALBUMS,
    SET_TOP_ARTISTS_ALBUMS,
    SET_SAVED_ALBUMS,
    SET_TRACK_RECOMMENDATIONS,
    SET_SAVED_PLAYLISTS,
    SET_NEW_RELEASES
} from "../actions/spotifyActions";

const initialState = {
    currentAlbum: null,
    favoriteAlbums: [],
    artistAlbums: {},
    searchAlbums: [],
    topArtists: [],
    savedAlbums: [],
    recommendations: [],
    playlists: [],
    newReleases: []
};

export default function spotifyReducer(state = initialState, action) {
    switch (action.type) {
        case SET_ALBUM:
            return { ...state, currentAlbum: action.payload };
        case SET_FAVORITE_ALBUMS:
            return { ...state, favoriteAlbums: action.payload };
        case SET_ARTIST_ALBUMS:
            return {
                ...state,
                artistAlbums: {
                    ...state.artistAlbums,
                    [action.payload.artistId]: action.payload.albums
                }
            };
        case SET_SEARCH_ALBUMS:
            return { ...state, searchAlbums: action.payload };
        case SET_TOP_ARTISTS_ALBUMS:
            return { ...state, topArtists: action.payload.topArtists, savedAlbums: action.payload.savedAlbums };
        case SET_SAVED_ALBUMS:
            return { ...state, savedAlbums: action.payload };
        case SET_TRACK_RECOMMENDATIONS:
            return { ...state, recommendations: action.payload };
        case SET_SAVED_PLAYLISTS:
            return { ...state, playlists: action.payload };
        case SET_NEW_RELEASES:
            return { ...state, newReleases: action.payload };
        default:
            return state;
    }
}


const initialState = {
    currentAlbum: null,
    favoriteAlbums: [],
    artistAlbums: {},
    searchAlbums: [],
    topArtists: [],
    topAlbums: [],
    savedAlbums: [],
    recommendations: {},
    playlists: [],
    newReleases: []
};

export default function spotifyReducer(state = initialState, action) {
    switch (action.type) {
        case "SET_ALBUM":
            return { ...state, currentAlbum: action.payload };

        case "SET_FAVORITE_ALBUMS":
            return { ...state, favoriteAlbums: action.payload };

        case "SET_ARTIST_ALBUMS":
            return {
                ...state,
                artistAlbums: {
                    ...state.artistAlbums,
                    [action.payload.artistId]: action.payload.albums
                }
            };

        case "SET_SEARCH_ALBUMS":
            return { ...state, searchAlbums: action.payload };

        case "SET_TOP_ARTISTS_ALBUMS":
            return {
                ...state,
                topArtists: action.payload.topArtists,
                topAlbums: action.payload.savedAlbums
            };

        case "SET_SAVED_ALBUMS":
            return { ...state, savedAlbums: action.payload };

        case "SET_TRACK_RECOMMENDATIONS":
            return { ...state, recommendations: action.payload };

        case "SET_SAVED_PLAYLISTS":
            return { ...state, playlists: action.payload };

        case "SET_NEW_RELEASES":
            return { ...state, newReleases: action.payload };

        default:
            return state;
    }
}
