module.exports = function (api) {
    api.cache(true);
    return {
        presets: ["babel-preset-expo"],
        plugins: ["@babel/plugin-proposal-export-namespace-from", "react-native-reanimated/plugin"],
    };
};

// module.exports = {
//     presets: ['module:metro-react-native-babel-preset'],
//     plugins: [
//         [
//             'module:react-native-dotenv',
//             {
//                 moduleName: '@env',
//             },
//         ],
//         'react-native-reanimated/plugin', //NOTE: this plugin has to be listed last
//     ],
// }

// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
//   plugins: ['react-native-reanimated/plugin'],
// };


// module.exports = function(api) {
//     api.cache(true);
//     return {
//         presets: ['babel-preset-expo'],
//         plugins: [
//             ['react-native-reanimated/plugin'],
//             ['react-native-worklets/plugin']
//         ],
//     };
// };
