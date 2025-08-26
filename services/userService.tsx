import { supabase } from "../src/lib/supabase";

export async function getUserData(userId) {
    try {
        const {data, error} = await supabase
        .from("users")
        .select()
        .eq("id", userId)
        .single()


        if (error) {
            return {success: false, msg: error?.message, id: userId};
        }

        return { success: true, data};
    }
    catch (error) {
        console.log("erro", error)
        return {success: false, msg: error.message};
    }
}