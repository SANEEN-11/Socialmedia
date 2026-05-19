import { StyleSheet } from 'react-native';

const style = StyleSheet.create({
  userTextContainer: {
    justifyContent: 'center',
    marginLeft: 15,
  },

  ring: {
    borderColor: 'pink',
    borderWidth: 2,
    padding: 5,
    borderRadius: 50,
  },

  user: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: 'Space Grotesk',
    fontSize: 16,
  },

  location: {
    color: 'grey',
    fontSize: 12,
  },
});

export default style;