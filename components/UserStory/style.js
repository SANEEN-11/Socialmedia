import { faBlackTie } from "@fortawesome/free-brands-svg-icons";
import { StyleSheet } from "react-native";

const style=StyleSheet.create(
    {

            storyContainer:{
                    marginRight:10,
            },

            ring:
            {
                borderColor:'pink',
                borderWidth:2,
                padding:5,
                borderRadius:50
            },

            firstName:{
                            fontFamily: 'Space Grotesk',
                            fontWeight:500,
                            fontSize:14,
                            color:faBlackTie,
                            marginTop:8,
                            textAlign:'center',

            },

            
    }
)

export default style;