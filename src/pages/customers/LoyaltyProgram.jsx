import { Shield, Gift, Star, Award } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function LoyaltyProgram() {
    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Loyalty & Rewards Program</h1>
                <p className="text-sm text-gray-500">Configure customer points calculation and reward tiers</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
                    <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
                        <Star size={24} />
                    </div>
                    <h2 className="font-semibold text-gray-800">Earn Rate</h2>
                    <p className="text-xs text-gray-500">1 Point earned for every ৳100 spent on eligible items</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                        <Gift size={24} />
                    </div>
                    <h2 className="font-semibold text-gray-800">Redemption Rate</h2>
                    <p className="text-xs text-gray-500">100 Points = ৳50 discount at POS checkout</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
                    <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
                        <Award size={24} />
                    </div>
                    <h2 className="font-semibold text-gray-800">Tier Levels</h2>
                    <p className="text-xs text-gray-500">Silver, Gold, and Platinum status based on annual purchase</p>
                </div>
            </div>
        </div>
    );
}

export default LoyaltyProgram;
