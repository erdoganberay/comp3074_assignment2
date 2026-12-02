import * as React from 'react';
import { Text, View, StyleSheet, TextInput, Button } from 'react-native';
import { useNavigation, NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

const styles = StyleSheet.create({
    title: {
        color: 'black',
        fontSize: 24,
        fontWeight: 'bold',
    },
    text: {
        color: 'black',
        fontSize: 14,
    },
    input: {
        borderWidth: 1,
        borderColor: 'black',
        width: 300,
        margin: 5
    },
    view: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 20

    },

});

function HomeScreen() {
        
    const [workedHours, setWorkedHours] = React.useState('');
    const [hourlyRate, setHourlyRate] = React.useState('');
    const [taxRate, setTaxRate] = React.useState('');

    const [overtimePay, setOvertimePay] = React.useState(0);
    const [totalPay, setTotalPay] = React.useState(0);
    const [pay, setPay] = React.useState(0);
    const [tax, setTax] = React.useState(0);

    function calculate() {
        const hours = Number(workedHours);
        const rate = Number(hourlyRate);
        const tax = Number(taxRate) / 100;

        let overtimePay = 0;
        let totalPay = 0;
        let pay = 0;
        let taxAmount = 0;

        if (hours <= 40) {
            pay = hours * rate;
            overtimePay = 0;
            totalPay = pay + overtimePay;
            taxAmount = pay * tax;
        } else {
            pay = 40 * rate;
            overtimePay = (hours - 40) * rate * 1.5;
            totalPay = pay + overtimePay;
            taxAmount = pay * tax;
        }


        setPay(pay);
        setOvertimePay(overtimePay);
        setTotalPay(totalPay);
        setTax(taxAmount);
    }


    return (
        <View style={styles.view}>
            <TextInput style={styles.input}
                placeholder="Number of hours worked"
                onChangeText={setWorkedHours}
            />
            <TextInput style={styles.input}
                placeholder="Hourly rate"
                onChangeText={setHourlyRate}
            />
            <TextInput style={styles.input}
                placeholder="Tax rate"
                onChangeText={setTaxRate}
            />
            <Button
                title="Calculate"
                onPress = {calculate} 
                color = "blue"
            />
            <Text>Regular Pay: ${pay.toFixed(2)}</Text>
            <Text>Overtime Pay: ${overtimePay.toFixed(2)}</Text>
            <Text>Total Pay: ${totalPay.toFixed(2)}</Text>
            <Text>Tax: ${tax.toFixed(2)}</Text>
</View>
    );
}

function AboutScreen() {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={styles.title}>George Brown Polytechnic</Text>
            <Text style={styles.text}>Name: Beray Erdogan</Text>
            <Text style={styles.text}>Id: 101582362</Text>
            <Text style={styles.text}>Course: COMP3074</Text>
        </View>
    );
}


const Drawer = createDrawerNavigator();

function MyDrawer() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name="Home" component={HomeScreen} />
            <Drawer.Screen name="About" component={AboutScreen} />
        </Drawer.Navigator>
    );
}

export default function App() {
    return (
        <NavigationContainer>
            <MyDrawer />
        </NavigationContainer>
    );
}

