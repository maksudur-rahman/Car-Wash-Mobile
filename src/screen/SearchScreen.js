import React from "react";
import { View } from "react-native";
import { Searchbar } from "react-native-paper";

const SearchScreen = () => {
    const [searchQuery, setSearchQuery] = React.useState('');
    return(<View style = {{marginTop : 40}}>

<Searchbar
      placeholder="Search"
      onChangeText={setSearchQuery}
      value={searchQuery}
    />

    </View>)

}

export default SearchScreen;