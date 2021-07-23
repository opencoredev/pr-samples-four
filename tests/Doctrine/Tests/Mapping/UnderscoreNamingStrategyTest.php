<?php

declare(strict_types=1);

namespace Doctrine\Tests\Mapping;

use Doctrine\Deprecations\Deprecation;
use Doctrine\Deprecations\PHPUnit\VerifyDeprecations;
use Doctrine\ORM\Mapping\UnderscoreNamingStrategy;
use PHPUnit\Framework\TestCase;

use const CASE_LOWER;

final class UnderscoreNamingStrategyTest extends TestCase
{
    use VerifyDeprecations;

    /** @test */
    public function checkDeprecationMessage(): void
    {
        $this->expectDeprecationWithIdentifier('https://code.example.com/ref');

        new UnderscoreNamingStrategy(CASE_LOWER, false);
    }

    /** @test */
    public function checkNoDeprecationMessageWhenNumberAwareEnabled(): void
    {
        $before = Deprecation::getTriggeredDeprecations()['https://code.example.com/ref'] ?? 0;

        new UnderscoreNamingStrategy(CASE_LOWER, true);

        $after = Deprecation::getTriggeredDeprecations()['https://code.example.com/ref'] ?? 0;

        $this->assertSame($before, $after);
    }
}
