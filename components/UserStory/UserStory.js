import React from 'react';
import PropTypes from 'prop-types';
import {Text,View,Image} from 'react-native'
import style from './style';
const UserStory=(props)=>{
    return <View style={style.storyContainer}>
      <View style={style.ring}>  
    <Image source={props.profileImage}/>
    </View>
    <Text style={style.firstName}>{props.firstName}</Text>
    </View>;
}

UserStory.propTypes={
    firstName:PropTypes.string.isRequired,
    profileImage:PropTypes.any.isRequired,
    imageDimensions:PropTypes.number.isRequired

}

export default UserStory