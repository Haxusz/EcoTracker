#include <iostream>
#include <iomanip>
using namespace std;

int main() 
{
    const double CAR_FACTOR = 0.21;         // kg CO2e per km
    const double ELECTRICITY_FACTOR = 0.50; // kg CO2e per kWh (update with local grid value)
    const double LOW_THRESHOLD = 5.0;       // kg CO2e

    double distance = 0, electricity = 0, carbon = 0;

    cout << "========================\n";
    cout << "       EcoTrack         \n";
    cout << " Carbon Footprint App   \n";
    cout << "========================\n";

    cout << "\nEnter car distance (km): ";
    cin >> distance;

    cout << "Enter electricity usage (kWh): ";
    cin >> electricity;

    if (!cin) {
        cout << "Error: Please enter a valid number!\n";
        return 1;
    }
    else if (distance < 0 || electricity < 0) {
        cout << "Error: Value cannot be negative!\n";
        return 1;
    }

    carbon = (distance * CAR_FACTOR) + (electricity * ELECTRICITY_FACTOR);

    cout << fixed << setprecision(2);

    cout << "\n------------------------\n";
    cout << "Your Carbon Footprint\n";
    cout << "------------------------\n";
    cout << "Total: " << carbon << " kg CO2e\n";

    if (carbon <= LOW_THRESHOLD) 
    {
        cout << "Impact Level: LOW\n";
        cout << "Tip: Keep up your eco-friendly habits!\n";
    } 
    else 
    {
        cout << "Impact Level: HIGH\n";
        cout << "Tip: Try public transport and save electricity.\n";
    }

    return 0;
}
