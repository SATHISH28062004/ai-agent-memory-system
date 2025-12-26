export function decide(corrections:string[]){
    const auto = corrections.length > 0;
    return {
        auto,
        confidence: auto ? 0.85 : 0.3,
        humanReview: !auto
    }
}
