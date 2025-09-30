import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Pressable,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { useSafeAreaInsets } from "react-native-safe-area-context"; 
import TabBarBackground from "../../assets/svg/TabBarBackground";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";
import Home from "../pages/home/Home";
import Plants from "../pages/plants/Plants";
import Therapy from "../pages/therapy/Therapy";
import Sustainability from "../pages/sustainability/Sustainability";
import { useCallback, useMemo, useRef } from "react";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import NewPlantingModal from "../components/modals/newPlantingModal/NewPlantingModal";
import { hp } from "../utils/common";

const Tabs = createBottomTabNavigator();


const CustomTabBarButton = ({ children, onPress }: any) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity
      style={styles.customButtonContainer}
      onPress={onPress}
      activeOpacity={0.8}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <View style={styles.customButton}>{children}</View>
    </TouchableOpacity>
  );
};

const TabIcon = ({
  focused,
  icon,
}: {
  focused: boolean;
  icon: React.ReactNode;
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View
      style={[
        styles.iconContainer,
        focused && {
          backgroundColor: theme.bottomTabsHighlight,
          shadowColor: "#000",
          shadowOpacity: 0.3,
          shadowRadius: 5,
          elevation: 5,
        },
      ]}
    >
      {icon}
    </View>
  );
};

export default function HomeTabs() {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const insets = useSafeAreaInsets();

  //modal
  const newPlantingModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["70%", "100%"], []);
  const handleOpenModal = useCallback(() => {
    newPlantingModalRef.current?.present();
  }, []);
  return (
    <>
      <NewPlantingModal ref={newPlantingModalRef} snapPoints={snapPoints} />
      <Tabs.Navigator
        screenOptions={{
          unmountOnBlur: true,
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: [styles.tabBar, {bottom: insets.bottom > 0 ? 0 : 15}],
          tabBarBackground: () => (
            <View style={{ alignItems: "center", width: "100%" }}>
              <TabBarBackground />
            </View>
          ),
          tabBarButton: (props) => (
            <Pressable {...props} android_ripple={null} />
          ),
        }}
      >
        <Tabs.Screen
          name="Home"
          component={Home}
          options={{
            // >>> OTIMIZAÇÃO CRÍTICA: Desmonta a tela quando ela não está em foco
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                icon={<MaterialIcons name="home" size={20} color="#fff" />}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="Plants"
          component={Plants}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                icon={
                  <Image
                    source={require("../../assets/icons/plant-icon.png")}
                    width={27}
                    height={23}
                    resizeMode="contain"
                  />
                }
              />
            ),
          }}
        />
        <Tabs.Screen
          name="New"
          component={() => null}
          options={{
            tabBarIcon: ({ focused }) => (
              <FontAwesome5 name="plus" size={25} color="#fff" />
            ),
            tabBarButton: (props) => (
              <CustomTabBarButton {...props} onPress={handleOpenModal} />
            ),
          }}
        />
        <Tabs.Screen
          name="Therapy"
          component={Therapy}
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                icon={
                  <FontAwesome5
                    name="hand-holding-heart"
                    size={20}
                    color="#fff"
                  />
                }
              />
            ),
          }}
        />
        <Tabs.Screen
          name="Sustainability"
          component={Sustainability}
          
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                icon={<FontAwesome5 name="recycle" size={20} color="#fff" />}
              />
            ),
          }}
        />
      </Tabs.Navigator>
    </>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({
    icon: {
      backgroundColor: theme.bottomTabsHighlight,
      height: 40,
      width: 40,
      borderRadius: 60,
      justifyContent: "center",
      alignItems: "center",
      shadowOffset: { width: 0, height: 8 },
    },
    customButtonContainer: {
      top: -hp(4),
      justifyContent: "center",
      alignItems: "center",
    },
    customButton: {
      width: 50,
      height: 50,
      borderRadius: 50,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.bottomTabsHighlight,
    },
    tabBar: {
      position: "absolute",
      elevation: 0,
      paddingTop: 10,
      borderTopWidth: 0,
      paddingHorizontal: 20,
    },
    iconContainer: {
      backgroundColor: "transparent",
      height: 40,
      width: 40,
      borderRadius: 60,
      justifyContent: "center",
      alignItems: "center",
      shadowOffset: { width: 0, height: 8 },
    },
  });
