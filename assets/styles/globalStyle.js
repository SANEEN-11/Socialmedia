import { StyleSheet } from 'react-native';

const globalStyle=StyleSheet.create({

    header:{
            marginRight:17,
            marginTop:20,
            flexDirection:'row',
            alignItems:'center',
            justifyContent:'space-between'
            },

    msgicon:
    {
        padding:5,
        backgroundColor:'pink',
        borderRadius:100
    },

    mesaagecount:{
        backgroundColor:'grey',
        justifyContent:'center',
        flexDirection:'row',
        width:15,
        height:15,
        borderRadius:25,
        alignItems:'center',
        position:'absolute',
        right:0,
        top:0
    },

    messageno:{
                color:'white',
                fontFamily: 'Space Grotesk',
                fontSize:10


    },

    userStory:{

        marginTop:20,
        marginHorizontal:28,
        

    },

    userPostcontainer:{
        marginHorizontal:25,
    },
})

export default globalStyle;
